import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BadRequestResponse, UnauthorizedResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const recordsHandler = new Hono()
  .get(
    '/records',
    describeRoute({
      summary: 'Get synced records',
      description: 'Returns data synced with Nango Sync',
      responses: {
        '200': {
          description: 'Successfully returned records',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    records: Type.Optional(
                      Type.Array(
                        Type.Object({
                          'your-properties': Type.Optional(
                            Type.String({
                              description: 'The data Nango synced in for you',
                              examples: [
                                'Your synced data, in the schema you (or Nango) defined in script',
                              ],
                            }),
                          ),
                          _nango_metadata: Type.Optional(
                            Type.Object({
                              deleted_at: Type.Optional(
                                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                                  description:
                                    'The timestamp at which Nango detected the record as deleted',
                                }),
                              ),
                              last_action: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('ADDED'),
                                    Type.Literal('UPDATED'),
                                    Type.Literal('DELETED'),
                                  ],
                                  { description: 'The last action seen on this record' },
                                ),
                              ),
                              first_seen_at: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'The timestamp at which Nango first saw this record',
                                  examples: ['2023-09-18T15:20:35.941305+00:00'],
                                }),
                              ),
                              last_modified_at: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description:
                                    'The timestamp at which Nango last detected a change to this record',
                                  examples: ['2023-09-18T15:20:35.941305+00:00'],
                                }),
                              ),
                              cursor: Type.Optional(
                                Type.String({
                                  description:
                                    'The current cursor of the record. Use this to fetch records updated after this record',
                                  examples: [
                                    'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                                  ],
                                }),
                              ),
                              pruned_at: Type.Optional(
                                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                                  description:
                                    'The timestamp at which the record payload was pruned (emptied)',
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_cursor: Type.Optional(
                      Type.String({
                        description: 'The base64-encoded cursor for pagination',
                        examples: [
                          'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          model: Type.String(),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(
            Type.Union([Type.Literal('added'), Type.Literal('updated'), Type.Literal('deleted')]),
          ),
          modified_after: Type.Optional(Type.String({ format: 'date-time' })),
          delta: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
          variant: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'connection-id': Type.String(), 'provider-config-key': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/records/prune',
    describeRoute({
      summary: 'Prune records',
      description:
        'Prunes synced records for a given connection and model using cursor-based pagination.\n\n**What is pruning:**\nPruning empties the record payload while preserving the record metadata.\n\n**Cursor behavior:**\nRecords are pruned up to and including the specified cursor.',
      responses: {
        '200': {
          description: 'Successfully pruned records',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer({
                      description: 'The number of records pruned in this request',
                      examples: [150],
                    }),
                    has_more: Type.Boolean({
                      description:
                        'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
                      examples: [true],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'connection-id': Type.String(), 'provider-config-key': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          model: Type.String({ description: 'The data model to prune records from' }),
          variant: Type.Optional(Type.String({ description: 'The variant of the model' })),
          until_cursor: Type.String({
            description:
              'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
          }),
          limit: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 10000,
              description:
                'The maximum number of records to prune in this request. Defaults to 1000.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

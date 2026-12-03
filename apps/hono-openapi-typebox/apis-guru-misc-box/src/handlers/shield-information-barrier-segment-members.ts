import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  UserBaseSchema,
} from '../components'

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

export const shieldInformationBarrierSegmentMembersHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_members',
    describeRoute({
      description:
        'Lists shield information barrier segment members\nbased on provided segment IDs.',
      operationId: 'get_shield_information_barrier_segment_members',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    entries: Type.Optional(Type.Array(ShieldInformationBarrierSegmentMemberSchema)),
                    limit: Type.Optional(
                      Type.Integer({
                        description:
                          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that value\nexceeded the maximum value\nallowed. The maximum value varies by API.',
                        examples: [1000],
                      }),
                    ),
                    next_marker: Type.Optional(
                      Type.String({
                        description: 'The marker for the start of the next page of results.',
                        examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Returns a paginated list of\nshield information barrier segment member objects.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barrier segment members',
      tags: ['Shield information barrier segment members'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          shield_information_barrier_segment_id: Type.String(),
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barrier_segment_members',
    describeRoute({
      description: 'Creates a new shield information barrier segment member.',
      operationId: 'post_shield_information_barrier_segment_members',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSegmentMemberSchema)),
            },
          },
          description: 'Returns a new shield information barrier segment Member object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the\nshield information barrier or Segment was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier segment member',
      tags: ['Shield information barrier segment members'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
          shield_information_barrier_segment: Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description:
                    'The ID reference of the\nrequesting shield information barrier segment.',
                  examples: ['432554'],
                }),
              ),
              type: Type.Optional(
                Type.Literal('shield_information_barrier_segment', {
                  description: 'The type of the shield barrier segment for this member.',
                  examples: ['shield_information_barrier_segment'],
                }),
              ),
            },
            {
              description:
                'The `type` and `id` of the\nrequested shield information barrier segment.',
            },
          ),
          type: Type.Optional(
            Type.Literal('shield_information_barrier_segment_member', {
              description: '-| A type of the shield barrier segment member.',
              examples: ['shield_information_barrier_segment_member'],
            }),
          ),
          user: Type.Intersect([
            UserBaseSchema,
            Type.Any({
              description:
                'The `type` and `id` of the requested shield information barrier segment Member.',
            }),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    describeRoute({
      description: 'Retrieves a shield information barrier\nsegment member by its ID.',
      operationId: 'get_shield_information_barrier_segment_members_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSegmentMemberSchema)),
            },
          },
          description: 'Returns the shield information barrier segment member object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if\nthe shield information barrier segment member was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier segment member by ID',
      tags: ['Shield information barrier segment members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ shield_information_barrier_segment_member_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    describeRoute({
      description: 'Deletes a shield information barrier\nsegment member based on provided ID.',
      operationId: 'delete_shield_information_barrier_segment_members_id',
      responses: {
        '204': {
          description: 'Returns an empty response if the\nsegment member was deleted successfully.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment member was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete shield information barrier segment member by ID',
      tags: ['Shield information barrier segment members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ shield_information_barrier_segment_member_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

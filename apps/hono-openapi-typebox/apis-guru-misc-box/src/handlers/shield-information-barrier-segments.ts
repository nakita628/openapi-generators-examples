import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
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

export const shieldInformationBarrierSegmentsHandler = new Hono()
  .get(
    '/shield_information_barrier_segments',
    describeRoute({
      description:
        'Retrieves a list of shield information barrier segment objects\nfor the specified Information Barrier ID.',
      operationId: 'get_shield_information_barrier_segments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    entries: Type.Optional(Type.Array(ShieldInformationBarrierSegmentSchema)),
                    limit: Type.Optional(
                      Type.Integer({
                        description:
                          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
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
          description: 'Returns a paginated list of shield information barrier segment objects.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the shield information\nBarrier of given ID was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barrier segments',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          shield_information_barrier_id: Type.String(),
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
    '/shield_information_barrier_segments',
    describeRoute({
      description: 'Creates a shield information barrier segment.',
      operationId: 'post_shield_information_barrier_segments',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSegmentSchema)),
            },
          },
          description: 'Returns a new shield information barrier segment object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the shield information barrier\nwas not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if there exists an shield information\nbarrier segment with same name.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier segment',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description: 'Description of the shield information barrier segment',
              examples: [
                "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
          name: Type.String({
            description: 'Name of the shield information barrier segment',
            examples: ['Investment Banking'],
          }),
          shield_information_barrier: ShieldInformationBarrierBaseSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    describeRoute({
      description: 'Retrieves shield information barrier segment based on provided ID..',
      operationId: 'get_shield_information_barrier_segments_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSegmentSchema)),
            },
          },
          description: 'Returns the shield information barrier segment object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier segment with specified ID',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ shield_information_barrier_segment_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    describeRoute({
      description: 'Updates the shield information barrier segment based on provided ID..',
      operationId: 'put_shield_information_barrier_segments_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSegmentSchema)),
            },
          },
          description: 'Returns the updated shield information barrier segment object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the shield information\nBarrier Segment was not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if there exists a shield information\nBarrier Segment with the same name.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update shield information barrier segment with specified ID',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ shield_information_barrier_segment_id: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            description: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The updated description for\nthe shield information barrier segment.',
                  examples: [
                    "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
                  ],
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.String({
                pattern: '\\S+',
                description: 'The updated name for the shield information barrier segment.',
                examples: ['Investment Banking'],
              }),
            ),
          },
          {
            description:
              "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    describeRoute({
      description: 'Deletes the shield information barrier segment\nbased on provided ID.',
      operationId: 'delete_shield_information_barrier_segments_id',
      responses: {
        '204': { description: 'Empty body in response' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the shield information\nbarrier segment with specified ID was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete shield information barrier segment',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ shield_information_barrier_segment_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

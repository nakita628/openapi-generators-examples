import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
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

export const shieldInformationBarrierSegmentRestrictionsHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_restrictions',
    describeRoute({
      description:
        'Lists shield information barrier segment restrictions\nbased on provided segment ID.',
      operationId: 'get_shield_information_barrier_segment_restrictions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    entries: Type.Optional(
                      Type.Array(ShieldInformationBarrierSegmentRestrictionSchema),
                    ),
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
          description:
            'Returns a paginated list of\nshield information barrier segment restriction objects.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barrier segment restrictions',
      tags: ['Shield information barrier segment restrictions'],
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
    '/shield_information_barrier_segment_restrictions',
    describeRoute({
      description: 'Creates a shield information barrier\nsegment restriction object.',
      operationId: 'post_shield_information_barrier_segment_restrictions',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema),
              ),
            },
          },
          description:
            'Returns the newly created Shield\nInformation Barrier Segment Restriction object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the\nshield information barrier or Segment was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier segment restriction',
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          restricted_segment: Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description:
                    'The ID reference of the restricted\nshield information barrier segment.',
                  examples: ['1910967'],
                }),
              ),
              type: Type.Optional(
                Type.Literal('shield_information_barrier_segment', {
                  description: 'The type of the restricted shield\ninformation barrier segment.',
                  examples: ['shield_information_barrier_segment'],
                }),
              ),
            },
            {
              description:
                'The `type` and `id` of the restricted\nshield information barrier segment.',
            },
          ),
          shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
          shield_information_barrier_segment: Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description:
                    'The ID reference of the requesting\nshield information barrier segment.',
                  examples: ['1910967'],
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
                'The `type` and `id` of the requested\nshield information barrier segment.',
            },
          ),
          type: Type.Literal('shield_information_barrier_segment_restriction', {
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            examples: ['shield_information_barrier_segment_restriction'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    describeRoute({
      description:
        'Retrieves a shield information barrier segment\nrestriction based on provided ID.',
      operationId: 'get_shield_information_barrier_segment_restrictions_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema),
              ),
            },
          },
          description: 'Returns the shield information barrier segment\nrestriction object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment\nrestriction was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier segment restriction by ID',
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ shield_information_barrier_segment_restriction_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    describeRoute({
      description: 'Delete shield information barrier segment restriction\nbased on provided ID.',
      operationId: 'delete_shield_information_barrier_segment_restrictions_id',
      responses: {
        '204': { description: 'Empty body in response' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment restriction was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete shield information barrier segment restriction by ID',
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ shield_information_barrier_segment_restriction_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

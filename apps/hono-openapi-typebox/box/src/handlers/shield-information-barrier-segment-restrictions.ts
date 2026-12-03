import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
  ShieldInformationBarrierSegmentRestrictionsSchema,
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
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    describeRoute({
      operationId: 'get_shield_information_barrier_segment_restrictions_id',
      summary: 'Get shield information barrier segment restriction by ID',
      description:
        'Retrieves a shield information barrier segment\nrestriction based on provided ID.',
      responses: {
        '200': {
          description: 'Returns the shield information barrier segment\nrestriction object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema),
              ),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier segment\nrestriction was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'delete_shield_information_barrier_segment_restrictions_id',
      summary: 'Delete shield information barrier segment restriction by ID',
      description: 'Delete shield information barrier segment restriction\nbased on provided ID.',
      responses: {
        '204': { description: 'Empty body in response.' },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier segment restriction was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
  .get(
    '/shield_information_barrier_segment_restrictions',
    describeRoute({
      operationId: 'get_shield_information_barrier_segment_restrictions',
      summary: 'List shield information barrier segment restrictions',
      description:
        'Lists shield information barrier segment restrictions\nbased on provided segment ID.',
      responses: {
        '200': {
          description:
            'Returns a paginated list of\nshield information barrier segment restriction objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionsSchema),
              ),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'post_shield_information_barrier_segment_restrictions',
      summary: 'Create shield information barrier segment restriction',
      description: 'Creates a shield information barrier\nsegment restriction object.',
      responses: {
        '201': {
          description:
            'Returns the newly created Shield\nInformation Barrier Segment Restriction object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema),
              ),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier or segment was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Literal('shield_information_barrier_segment_restriction', {
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            examples: ['shield_information_barrier_segment_restriction'],
          }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

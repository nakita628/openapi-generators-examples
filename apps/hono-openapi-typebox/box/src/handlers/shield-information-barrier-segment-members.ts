import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  ShieldInformationBarrierSegmentMembersSchema,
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
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    describeRoute({
      operationId: 'get_shield_information_barrier_segment_members_id',
      summary: 'Get shield information barrier segment member by ID',
      description: 'Retrieves a shield information barrier\nsegment member by its ID.',
      responses: {
        '200': {
          description: 'Returns the shield information barrier segment member object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSegmentMemberSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if\nthe shield information barrier segment member was not found.',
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
      operationId: 'delete_shield_information_barrier_segment_members_id',
      summary: 'Delete shield information barrier segment member by ID',
      description: 'Deletes a shield information barrier\nsegment member based on provided ID.',
      responses: {
        '204': {
          description: 'Returns an empty response if the\nsegment member was deleted successfully.',
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier segment member was not found.',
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
  .get(
    '/shield_information_barrier_segment_members',
    describeRoute({
      operationId: 'get_shield_information_barrier_segment_members',
      summary: 'List shield information barrier segment members',
      description:
        'Lists shield information barrier segment members\nbased on provided segment IDs.',
      responses: {
        '200': {
          description:
            'Returns a paginated list of\nshield information barrier segment member objects.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSegmentMembersSchema)),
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
      operationId: 'post_shield_information_barrier_segment_members',
      summary: 'Create shield information barrier segment member',
      description: 'Creates a new shield information barrier segment member.',
      responses: {
        '201': {
          description: 'Returns a new shield information barrier segment member object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSegmentMemberSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns an error if the\nshield information barrier or segment was not found.',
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
      tags: ['Shield information barrier segment members'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Literal('shield_information_barrier_segment_member', {
              description: 'A type of the shield barrier segment member.',
              examples: ['shield_information_barrier_segment_member'],
            }),
          ),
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
          user: UserBaseSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  EnterpriseBaseSchema,
  ShieldInformationBarrierSchema,
  ShieldInformationBarriersSchema,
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

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    describeRoute({
      operationId: 'get_shield_information_barriers_id',
      summary: 'Get shield information barrier with specified ID',
      description: 'Get shield information barrier based on provided ID.',
      responses: {
        '200': {
          description: 'Returns the shield information barrier object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if\nthe shield information barrier was not found.',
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
      tags: ['Shield information barriers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ shield_information_barrier_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers/change_status',
    describeRoute({
      operationId: 'post_shield_information_barriers_change_status',
      summary: 'Add changed status of shield information barrier with specified ID',
      description: 'Change status of shield information barrier with the specified ID.',
      responses: {
        '200': {
          description: 'Returns the updated shield information barrier object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error if there exists Conflicts\nwith existing information barriers.',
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
      tags: ['Shield information barriers'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            description: 'The ID of the shield information barrier.',
            examples: ['1910967'],
          }),
          status: Type.Union([Type.Literal('pending'), Type.Literal('disabled')], {
            description: 'The desired status for the shield information barrier.',
            examples: ['pending'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barriers',
    describeRoute({
      operationId: 'get_shield_information_barriers',
      summary: 'List shield information barriers',
      description:
        'Retrieves a list of shield information barrier objects\nfor the enterprise of JWT.',
      responses: {
        '200': {
          description:
            'Returns a paginated list of\nshield information barrier objects,\nempty list if currently no barrier.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarriersSchema)),
            },
          },
        },
        '404': {
          description: 'Returns a `not_found` error if could not find an enterprise using JWT.',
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
      tags: ['Shield information barriers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    '/shield_information_barriers',
    describeRoute({
      operationId: 'post_shield_information_barriers',
      summary: 'Create shield information barrier',
      description:
        'Creates a shield information barrier to\nseparate individuals/groups within the same\nfirm and prevents confidential information passing between them.',
      responses: {
        '201': {
          description: 'Returns a new shield information barrier object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShieldInformationBarrierSchema)),
            },
          },
        },
        '400': {
          description: 'Returns an error if the enterprise is missing from the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when an incorrect or null enterprise is present in the request body.',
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
      tags: ['Shield information barriers'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ enterprise: EnterpriseBaseSchema }))),
    (c) => { throw new Error('Not implemented') },
  )

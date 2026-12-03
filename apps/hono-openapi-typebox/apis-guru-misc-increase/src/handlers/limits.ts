import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateALimitParametersSchema,
  ErrorSchema,
  LimitSchema,
  LimitListSchema,
  UpdateALimitParametersSchema,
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

export const limitsHandler = new Hono()
  .get(
    '/limits',
    describeRoute({
      operationId: 'list_limits',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LimitListSchema)) },
          },
          description: 'Limit List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Limits',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          model_id: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description: 'The model to retrieve limits for.',
            }),
          ),
          status: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description: 'The status to retrieve limits for.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/limits',
    describeRoute({
      operationId: 'create_a_limit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LimitSchema)) } },
          description: 'Limit',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create a Limit',
    }),
    validator('json', toStandardSchemaV1(CreateALimitParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/limits/:limit_id',
    describeRoute({
      operationId: 'retrieve_a_limit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LimitSchema)) } },
          description: 'Limit',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Limit',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          limit_id: Type.String({ description: 'The identifier of the Limit to retrieve.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/limits/:limit_id',
    describeRoute({
      operationId: 'update_a_limit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LimitSchema)) } },
          description: 'Limit',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Update a Limit',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ limit_id: Type.String({ description: 'The limit to update.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateALimitParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )

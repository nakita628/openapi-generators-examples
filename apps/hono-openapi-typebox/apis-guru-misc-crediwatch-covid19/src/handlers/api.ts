import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  HTTPValidationErrorSchema,
  StatusCallSchema,
  VerifyNameSchema,
  VerifyPhoneSchema,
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

export const apiHandler = new Hono()
  .get(
    '/api/v1/status/call',
    describeRoute({
      operationId: 'status_call_api_v1_status_call_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StatusCallSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Status Call',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/status/sku',
    describeRoute({
      operationId: 'status_sku_api_v1_status_sku_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StatusCallSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Status Sku',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/name',
    describeRoute({
      operationId: 'verify_name_api_v1_verify_name_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VerifyNameSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Verify Name',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/phone',
    describeRoute({
      operationId: 'verify_business_api_v1_verify_phone_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VerifyPhoneSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Verify Business',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          locking_period: Type.Optional(Type.Any({ default: 24 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/sku',
    describeRoute({
      operationId: 'verify_sku_api_v1_verify_sku_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VerifyPhoneSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Verify Sku',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          locking_period: Type.Optional(Type.Any({ default: 24 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

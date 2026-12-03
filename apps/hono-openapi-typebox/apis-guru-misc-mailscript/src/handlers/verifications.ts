import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  AddVerificationResponseSchema,
  ErrorResponseSchema,
  GetAllVerificationsResponseSchema,
  VerifyEmailRequestSchema,
  VerifySmsRequestSchema,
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

export const verificationsHandler = new Hono()
  .get(
    '/verifications',
    describeRoute({
      operationId: 'getAllVerifications',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAllVerificationsResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
      },
      summary: 'Get all verificats for the user',
      tags: ['verifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications',
    describeRoute({
      operationId: 'addVerification',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddVerificationResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
      },
      summary: 'Start verification process for external email address or sms number',
      tags: ['verifications'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/:verification/verify',
    describeRoute({
      operationId: 'verify',
      responses: {
        '200': { description: 'Successful operation' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not authorized or bad code',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found',
        },
      },
      summary: 'Verify an email address or sms number with a code',
      tags: ['verifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ verification: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([VerifyEmailRequestSchema, VerifySmsRequestSchema])),
    ),
    (c) => { throw new Error('Not implemented') },
  )

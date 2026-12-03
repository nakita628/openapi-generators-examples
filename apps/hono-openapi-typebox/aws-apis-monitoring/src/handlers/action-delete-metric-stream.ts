import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServiceFaultSchema,
  InvalidParameterValueExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  DeleteMetricStreamOutputSchema,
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

export const actionDeleteMetricStreamHandler = new Hono()
  .get(
    '/#Action=DeleteMetricStream',
    describeRoute({
      operationId: 'GET_DeleteMetricStream',
      description: 'Permanently deletes the metric stream that you specify.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeleteMetricStreamOutputSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalServiceFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingRequiredParameterException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({ minLength: 1, maxLength: 255 }),
          Action: Type.Literal('DeleteMetricStream'),
          Version: Type.Literal('2010-08-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteMetricStream',
    describeRoute({
      operationId: 'POST_DeleteMetricStream',
      description: 'Permanently deletes the metric stream that you specify.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeleteMetricStreamOutputSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalServiceFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingRequiredParameterException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeleteMetricStream'),
          Version: Type.Literal('2010-08-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

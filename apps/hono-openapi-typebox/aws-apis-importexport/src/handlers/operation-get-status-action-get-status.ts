import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidJobIdExceptionSchema,
  ExpiredJobIdExceptionSchema,
  CanceledJobIdExceptionSchema,
  InvalidAccessKeyIdExceptionSchema,
  InvalidVersionExceptionSchema,
  GetStatusOutputSchema,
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

export const operationGetStatusActionGetStatusHandler = new Hono()
  .get(
    '/#Operation=GetStatus&Action=GetStatus',
    describeRoute({
      operationId: 'GET_GetStatus',
      description:
        'This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(GetStatusOutputSchema)) } },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidJobIdExceptionSchema)) },
          },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ExpiredJobIdExceptionSchema)) },
          },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CanceledJobIdExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVersionExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AWSAccessKeyId: Type.String(),
          Action: Type.Literal('GetStatus'),
          SignatureMethod: Type.String(),
          SignatureVersion: Type.String(),
          Timestamp: Type.String(),
          Version: Type.Literal('2010-06-01'),
          Signature: Type.String(),
          JobId: Type.String({
            description: 'A unique identifier which refers to a particular job.',
          }),
          APIVersion: Type.Optional(
            Type.String({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Type.Literal('GetStatus'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=GetStatus&Action=GetStatus',
    describeRoute({
      operationId: 'POST_GetStatus',
      description:
        'This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(GetStatusOutputSchema)) } },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidJobIdExceptionSchema)) },
          },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ExpiredJobIdExceptionSchema)) },
          },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CanceledJobIdExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVersionExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AWSAccessKeyId: Type.String(),
          Action: Type.Literal('GetStatus'),
          SignatureMethod: Type.String(),
          SignatureVersion: Type.String(),
          Timestamp: Type.String(),
          Version: Type.Literal('2010-06-01'),
          Signature: Type.String(),
          Operation: Type.Literal('GetStatus'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

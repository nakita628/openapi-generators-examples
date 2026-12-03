import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  AutomationExecutionNotFoundExceptionSchema,
  SendAutomationSignalResultSchema,
  SendAutomationSignalRequestSchema,
  AutomationStepNotFoundExceptionSchema,
  InvalidAutomationSignalExceptionSchema,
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

export const xAmzTargetAmazonSsmSendAutomationSignalHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.SendAutomationSignal',
  describeRoute({
    operationId: 'SendAutomationSignal',
    description:
      'Sends a signal to an Automation execution to change the current behavior or status of the execution. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SendAutomationSignalResultSchema)),
          },
        },
      },
      '480': {
        description: 'AutomationExecutionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AutomationExecutionNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'AutomationStepNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AutomationStepNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidAutomationSignalException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAutomationSignalExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
    },
  }),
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
        'x-amz-target': Type.Literal('AmazonSSM.SendAutomationSignal'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(SendAutomationSignalRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

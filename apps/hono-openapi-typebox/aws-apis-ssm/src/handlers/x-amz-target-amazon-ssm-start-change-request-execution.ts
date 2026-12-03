import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  IdempotentParameterMismatchSchema,
  AutomationDefinitionNotFoundExceptionSchema,
  InvalidAutomationExecutionParametersExceptionSchema,
  AutomationExecutionLimitExceededExceptionSchema,
  AutomationDefinitionVersionNotFoundExceptionSchema,
  StartChangeRequestExecutionResultSchema,
  StartChangeRequestExecutionRequestSchema,
  AutomationDefinitionNotApprovedExceptionSchema,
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

export const xAmzTargetAmazonSsmStartChangeRequestExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartChangeRequestExecution',
  describeRoute({
    operationId: 'StartChangeRequestExecution',
    description:
      'Creates a change request for Change Manager. The Automation runbooks specified in the change request run only after all required approvals for the change request have been received.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StartChangeRequestExecutionResultSchema)),
          },
        },
      },
      '480': {
        description: 'AutomationDefinitionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AutomationDefinitionNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidAutomationExecutionParametersException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(InvalidAutomationExecutionParametersExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'AutomationExecutionLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AutomationExecutionLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AutomationDefinitionVersionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(AutomationDefinitionVersionNotFoundExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'IdempotentParameterMismatch',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchSchema)),
          },
        },
      },
      '485': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '486': {
        description: 'AutomationDefinitionNotApprovedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AutomationDefinitionNotApprovedExceptionSchema)),
          },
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
        'x-amz-target': Type.Literal('AmazonSSM.StartChangeRequestExecution'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(StartChangeRequestExecutionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

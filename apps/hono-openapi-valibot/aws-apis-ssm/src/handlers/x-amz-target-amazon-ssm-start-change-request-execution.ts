import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(StartChangeRequestExecutionResultSchema) },
        },
      },
      '480': {
        description: 'AutomationDefinitionNotFoundException',
        content: {
          'application/json': { schema: resolver(AutomationDefinitionNotFoundExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidAutomationExecutionParametersException',
        content: {
          'application/json': {
            schema: resolver(InvalidAutomationExecutionParametersExceptionSchema),
          },
        },
      },
      '482': {
        description: 'AutomationExecutionLimitExceededException',
        content: {
          'application/json': { schema: resolver(AutomationExecutionLimitExceededExceptionSchema) },
        },
      },
      '483': {
        description: 'AutomationDefinitionVersionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(AutomationDefinitionVersionNotFoundExceptionSchema),
          },
        },
      },
      '484': {
        description: 'IdempotentParameterMismatch',
        content: { 'application/json': { schema: resolver(IdempotentParameterMismatchSchema) } },
      },
      '485': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '486': {
        description: 'AutomationDefinitionNotApprovedException',
        content: {
          'application/json': { schema: resolver(AutomationDefinitionNotApprovedExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.StartChangeRequestExecution'),
    }),
  ),
  validator('json', StartChangeRequestExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

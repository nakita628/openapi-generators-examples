import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidTargetSchema,
  IdempotentParameterMismatchSchema,
  StartAutomationExecutionResultSchema,
  StartAutomationExecutionRequestSchema,
  AutomationDefinitionNotFoundExceptionSchema,
  InvalidAutomationExecutionParametersExceptionSchema,
  AutomationExecutionLimitExceededExceptionSchema,
  AutomationDefinitionVersionNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmStartAutomationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartAutomationExecution',
  describeRoute({
    operationId: 'StartAutomationExecution',
    description: 'Initiates execution of an Automation runbook.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartAutomationExecutionResultSchema) } },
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
        description: 'InvalidTarget',
        content: { 'application/json': { schema: resolver(InvalidTargetSchema) } },
      },
      '486': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.StartAutomationExecution'",
    }),
  ),
  validator('json', StartAutomationExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

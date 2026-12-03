import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalErrorExceptionSchema,
  ValidationExceptionSchema,
  ModifyReportDefinitionResponseSchema,
  ModifyReportDefinitionRequestSchema,
} from '../components'

export const xAmzTargetAwsOrigamiServiceGatewayServiceModifyReportDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition',
    describeRoute({
      operationId: 'ModifyReportDefinition',
      description: 'Allows you to programatically update your report preferences.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ModifyReportDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
        'x-amz-target': "'AWSOrigamiServiceGatewayService.ModifyReportDefinition'",
      }),
    ),
    validator('json', ModifyReportDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

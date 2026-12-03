import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OptInRequiredExceptionSchema,
  InternalServerExceptionSchema,
  ServiceUnavailableExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidParameterValueExceptionSchema,
  MissingAuthenticationTokenSchema,
  ThrottlingExceptionSchema,
  LimitExceededExceptionSchema,
  GetLambdaFunctionRecommendationsResponseSchema,
  GetLambdaFunctionRecommendationsRequestSchema,
} from '../components'

export const xAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations',
    describeRoute({
      operationId: 'GetLambdaFunctionRecommendations',
      description:
        '<p>Returns Lambda function recommendations.</p> <p>Compute Optimizer generates recommendations for functions that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetLambdaFunctionRecommendationsResponseSchema),
            },
          },
        },
        '480': {
          description: 'OptInRequiredException',
          content: { 'application/json': { schema: resolver(OptInRequiredExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '485': {
          description: 'MissingAuthenticationToken',
          content: { 'application/json': { schema: resolver(MissingAuthenticationTokenSchema) } },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '487': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'x-amz-target': "'ComputeOptimizerService.GetLambdaFunctionRecommendations'",
      }),
    ),
    validator('json', GetLambdaFunctionRecommendationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

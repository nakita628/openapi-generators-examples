import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  ServiceUnavailableExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidInputExceptionSchema,
  GetHomeRegionResultSchema,
  GetHomeRegionRequestSchema,
} from '../components'

export const xAmzTargetAwsMigrationHubMultiAccountServiceGetHomeRegionHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
  describeRoute({
    operationId: 'GetHomeRegion',
    description:
      "Returns the calling account’s home region, if configured. This API is used by other AWS services to determine the regional endpoint for calling AWS Application Discovery Service and Migration Hub. You must call <code>GetHomeRegion</code> at least once before you call any other AWS Application Discovery Service and AWS Migration Hub APIs, to obtain the account's Migration Hub home region.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetHomeRegionResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': "'AWSMigrationHubMultiAccountService.GetHomeRegion'",
    }),
  ),
  validator('json', GetHomeRegionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

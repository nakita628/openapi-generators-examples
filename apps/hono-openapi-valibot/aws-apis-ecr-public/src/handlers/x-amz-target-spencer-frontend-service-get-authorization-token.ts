import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  GetAuthorizationTokenResponseSchema,
  GetAuthorizationTokenRequestSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceGetAuthorizationTokenHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken',
  describeRoute({
    operationId: 'GetAuthorizationToken',
    description:
      'Retrieves an authorization token. An authorization token represents your IAM authentication credentials. You can use it to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. This API requires the <code>ecr-public:GetAuthorizationToken</code> and <code>sts:GetServiceBearerToken</code> permissions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetAuthorizationTokenResponseSchema) } },
      },
      '480': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedCommandException',
        content: { 'application/json': { schema: resolver(UnsupportedCommandExceptionSchema) } },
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
      'x-amz-target': v.literal('SpencerFrontendService.GetAuthorizationToken'),
    }),
  ),
  validator('json', GetAuthorizationTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  RepositoryPolicyNotFoundExceptionSchema,
  GetRepositoryPolicyResponseSchema,
  GetRepositoryPolicyRequestSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceGetRepositoryPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy',
  describeRoute({
    operationId: 'GetRepositoryPolicy',
    description: 'Retrieves the repository policy for the specified repository.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetRepositoryPolicyResponseSchema) } },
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
        description: 'RepositoryNotFoundException',
        content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'RepositoryPolicyNotFoundException',
        content: {
          'application/json': { schema: resolver(RepositoryPolicyNotFoundExceptionSchema) },
        },
      },
      '484': {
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
      'x-amz-target': v.literal('SpencerFrontendService.GetRepositoryPolicy'),
    }),
  ),
  validator('json', GetRepositoryPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.GetRepositoryPolicy'",
    }),
  ),
  validator('json', GetRepositoryPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

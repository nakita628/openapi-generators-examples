import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ListRepositorySyncDefinitionsOutputSchema,
  ListRepositorySyncDefinitionsInputSchema,
} from '../components'

export const xAmzTargetAwsProton20200720ListRepositorySyncDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions',
  describeRoute({
    operationId: 'ListRepositorySyncDefinitions',
    description: 'List repository sync definitions with detail data.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListRepositorySyncDefinitionsOutputSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'nextToken?': 'string' })),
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
      'x-amz-target': "'AwsProton20200720.ListRepositorySyncDefinitions'",
    }),
  ),
  validator('json', ListRepositorySyncDefinitionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)

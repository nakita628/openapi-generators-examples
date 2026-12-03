import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ListTaskDefinitionsResponseSchema,
  ListTaskDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListTaskDefinitionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTaskDefinitions',
    describeRoute({
      operationId: 'ListTaskDefinitions',
      description:
        'Returns a list of task definitions that are registered to your account. You can filter the results by family name with the <code>familyPrefix</code> parameter or by status with the <code>status</code> parameter.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTaskDefinitionsResponseSchema) } },
        },
        '480': {
          description: 'ServerException',
          content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
        },
        '481': {
          description: 'ClientException',
          content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListTaskDefinitions'",
      }),
    ),
    validator('json', ListTaskDefinitionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListWorkGroupsOutputSchema,
  ListWorkGroupsInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListWorkGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListWorkGroups',
  describeRoute({
    operationId: 'ListWorkGroups',
    description: 'Lists available workgroups for the account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWorkGroupsOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonAthena.ListWorkGroups'",
    }),
  ),
  validator('json', ListWorkGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)

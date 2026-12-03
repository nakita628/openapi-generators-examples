import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  ListPartnerEventSourceAccountsResponseSchema,
  ListPartnerEventSourceAccountsRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListPartnerEventSourceAccountsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts',
  describeRoute({
    operationId: 'ListPartnerEventSourceAccounts',
    description:
      'An SaaS partner can use this operation to display the Amazon Web Services account ID that a particular partner event source name is associated with. This operation is not used by Amazon Web Services customers.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListPartnerEventSourceAccountsResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '482': {
        description: 'OperationDisabledException',
        content: { 'application/json': { schema: resolver(OperationDisabledExceptionSchema) } },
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
      'x-amz-target': "'AWSEvents.ListPartnerEventSourceAccounts'",
    }),
  ),
  validator('json', ListPartnerEventSourceAccountsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

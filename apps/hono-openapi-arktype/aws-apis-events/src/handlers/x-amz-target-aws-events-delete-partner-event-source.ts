import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConcurrentModificationExceptionSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  DeletePartnerEventSourceRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsDeletePartnerEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeletePartnerEventSource',
  describeRoute({
    operationId: 'DeletePartnerEventSource',
    description:
      '<p>This operation is used by SaaS partners to delete a partner event source. This operation is not used by Amazon Web Services customers.</p> <p>When you delete an event source, the status of the corresponding partner event bus in the Amazon Web Services customer account becomes DELETED.</p> <p/>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': "'AWSEvents.DeletePartnerEventSource'",
    }),
  ),
  validator('json', DeletePartnerEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

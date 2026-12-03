import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { QueueDoesNotExistSchema, PurgeQueueInProgressSchema } from '../components'

export const actionPurgeQueueHandler = new Hono().post(
  '/#Action=PurgeQueue',
  describeRoute({
    operationId: 'POST_PurgeQueue',
    description:
      "<p>Deletes available messages in a queue (including in-flight messages) specified by the <code>QueueURL</code> parameter.</p> <important> <p>When you use the <code>PurgeQueue</code> action, you can't retrieve any messages deleted from a queue.</p> <p>The message deletion process takes up to 60 seconds. We recommend waiting for 60 seconds regardless of your queue's size. </p> </important> <p>Messages sent to the queue <i>before</i> you call <code>PurgeQueue</code> might be received but are deleted within the next minute.</p> <p>Messages sent to the queue <i>after</i> you call <code>PurgeQueue</code> might be deleted while the queue is being purged.</p>",
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'QueueDoesNotExist',
        content: { 'text/xml': { schema: resolver(QueueDoesNotExistSchema) } },
      },
      '481': {
        description: 'PurgeQueueInProgress',
        content: { 'text/xml': { schema: resolver(PurgeQueueInProgressSchema) } },
      },
    },
  }),
  validator('query', type({ Action: "'PurgeQueue'", Version: "'2012-11-05'" })),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

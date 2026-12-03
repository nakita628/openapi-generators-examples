import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EventSchema, BadRequestExceptionSchema } from '../components'

export const _20140605Handler = new Hono().post(
  '/2014-06-05/events#x-amz-Client-Context',
  describeRoute({
    operationId: 'PutEvents',
    description:
      'The PutEvents operation records one or more events. You can have up to 1,500 unique custom events per app, any combination of up to 40 attributes and metrics per custom event, and any number of attribute or metric values.',
    responses: {
      '202': { description: 'Success' },
      '400': {
        description: 'BadRequestException',
        'x-aws-exception': true,
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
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
      'x-amz-client-context': 'string',
      'x-amz-client-context-encoding?': 'string',
    }),
  ),
  validator(
    'json',
    type({ events: type(EventSchema).array().describe('An array of Event JSON objects') }),
  ),
  (c) => { throw new Error('Not implemented') },
)

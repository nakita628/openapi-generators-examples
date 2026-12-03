import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-client-context': v.string(),
      'x-amz-client-context-encoding': v.optional(v.string()),
    }),
  ),
  validator(
    'json',
    v.object({
      events: v.pipe(v.array(EventSchema), v.description('An array of Event JSON objects')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

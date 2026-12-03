import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-client-context': z.string(),
      'x-amz-client-context-encoding': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      events: z.array(EventSchema).meta({ description: 'An array of Event JSON objects' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetAccountSendingEnabledResponseSchema } from '../components'

export const actionGetAccountSendingEnabledHandler = new Hono()
  .get(
    '/#Action=GetAccountSendingEnabled',
    describeRoute({
      operationId: 'GET_GetAccountSendingEnabled',
      description:
        '<p>Returns the email sending status of the Amazon SES account for the current region.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetAccountSendingEnabledResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('GetAccountSendingEnabled'), Version: v.literal('2010-12-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetAccountSendingEnabled',
    describeRoute({
      operationId: 'POST_GetAccountSendingEnabled',
      description:
        '<p>Returns the email sending status of the Amazon SES account for the current region.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetAccountSendingEnabledResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('GetAccountSendingEnabled'), Version: v.literal('2010-12-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

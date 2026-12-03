import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListVerifiedEmailAddressesResponseSchema } from '../components'

export const actionListVerifiedEmailAddressesHandler = new Hono()
  .get(
    '/#Action=ListVerifiedEmailAddresses',
    describeRoute({
      operationId: 'GET_ListVerifiedEmailAddresses',
      description:
        'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListVerifiedEmailAddressesResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ListVerifiedEmailAddresses'),
        Version: v.literal('2010-12-01'),
      }),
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
    '/#Action=ListVerifiedEmailAddresses',
    describeRoute({
      operationId: 'POST_ListVerifiedEmailAddresses',
      description:
        'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListVerifiedEmailAddressesResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ListVerifiedEmailAddresses'),
        Version: v.literal('2010-12-01'),
      }),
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

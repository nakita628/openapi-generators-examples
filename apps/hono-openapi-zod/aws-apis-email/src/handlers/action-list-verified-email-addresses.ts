import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        Action: z.literal('ListVerifiedEmailAddresses'),
        Version: z.literal('2010-12-01'),
      }),
    ),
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
      }),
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
      z.object({
        Action: z.literal('ListVerifiedEmailAddresses'),
        Version: z.literal('2010-12-01'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

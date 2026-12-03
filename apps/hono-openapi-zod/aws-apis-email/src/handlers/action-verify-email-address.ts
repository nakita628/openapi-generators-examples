import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionVerifyEmailAddressHandler = new Hono()
  .get(
    '/#Action=VerifyEmailAddress',
    describeRoute({
      operationId: 'GET_VerifyEmailAddress',
      description:
        'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        EmailAddress: z.string(),
        Action: z.literal('VerifyEmailAddress'),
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
    '/#Action=VerifyEmailAddress',
    describeRoute({
      operationId: 'POST_VerifyEmailAddress',
      description:
        'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('VerifyEmailAddress'), Version: z.literal('2010-12-01') }),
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

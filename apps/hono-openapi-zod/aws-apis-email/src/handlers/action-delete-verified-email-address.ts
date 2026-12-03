import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionDeleteVerifiedEmailAddressHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedEmailAddress',
    describeRoute({
      operationId: 'GET_DeleteVerifiedEmailAddress',
      description:
        'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        EmailAddress: z.string(),
        Action: z.literal('DeleteVerifiedEmailAddress'),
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
    '/#Action=DeleteVerifiedEmailAddress',
    describeRoute({
      operationId: 'POST_DeleteVerifiedEmailAddress',
      description:
        'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteVerifiedEmailAddress'),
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

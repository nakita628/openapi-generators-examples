import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        EmailAddress: v.string(),
        Action: v.literal('DeleteVerifiedEmailAddress'),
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
    '/#Action=DeleteVerifiedEmailAddress',
    describeRoute({
      operationId: 'POST_DeleteVerifiedEmailAddress',
      description:
        'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DeleteVerifiedEmailAddress'),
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

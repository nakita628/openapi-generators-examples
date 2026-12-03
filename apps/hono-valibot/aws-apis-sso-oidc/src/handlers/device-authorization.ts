import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deviceAuthorizationHandler = new Hono().post(
  '/device_authorization',
  sValidator(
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
  sValidator(
    'json',
    v.object({
      clientId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
        ),
      ),
      clientSecret: v.pipe(
        v.string(),
        v.description(
          'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
        ),
      ),
      startUrl: v.pipe(
        v.string(),
        v.description(
          'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

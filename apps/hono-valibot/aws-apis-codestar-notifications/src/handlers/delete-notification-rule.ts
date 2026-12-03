import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteNotificationRuleHandler = new Hono().post(
  '/deleteNotificationRule',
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
      Arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

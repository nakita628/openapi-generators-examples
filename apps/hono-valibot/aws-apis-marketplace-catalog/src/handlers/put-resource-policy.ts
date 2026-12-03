import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const putResourcePolicyHandler = new Hono().post(
  '/PutResourcePolicy',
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
      ResourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
        ),
      ),
      Policy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(10240),
        ),
        v.description('The policy document to set; formatted in JSON.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

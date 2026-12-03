import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteTargetHandler = new Hono().post(
  '/deleteTarget',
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
      TargetAddress: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320)),
        v.description(
          'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
        ),
      ),
      ForceUnsubscribeAll: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

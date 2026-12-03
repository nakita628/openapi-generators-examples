import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionGetTemplateHandler = new Hono()
  .get(
    '/#Action=GetTemplate',
    sValidator(
      'query',
      v.object({
        StackName: v.optional(v.string()),
        ChangeSetName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
        ),
        TemplateStage: v.optional(v.picklist(['Original', 'Processed'])),
        Action: v.literal('GetTemplate'),
        Version: v.literal('2010-05-15'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetTemplate',
    sValidator(
      'query',
      v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-05-15') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )

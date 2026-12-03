import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionModifyLaunchTemplateHandler = new Hono()
  .get(
    '/#Action=ModifyLaunchTemplate',
    sValidator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ClientToken: v.optional(v.string()),
        LaunchTemplateId: v.optional(v.string()),
        LaunchTemplateName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9\(\)\.\-\/_]+/),
            v.minCodePoints(3),
            v.maxCodePoints(128),
          ),
        ),
        SetDefaultVersion: v.optional(v.string()),
        Action: v.literal('ModifyLaunchTemplate'),
        Version: v.literal('2016-11-15'),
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
    '/#Action=ModifyLaunchTemplate',
    sValidator(
      'query',
      v.object({ Action: v.literal('ModifyLaunchTemplate'), Version: v.literal('2016-11-15') }),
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

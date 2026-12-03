import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const associationsessionsHandler = new Hono()
  .get(
    '/associationsessions/start',
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        productCode: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['AFC', 'AFG', 'AFMC', 'AFS', 'AFV'])),
        ),
        websiteUrl: v.string(),
        callbackUrl: v.optional(v.string()),
        userLocale: v.optional(v.string()),
        websiteLocale: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/associationsessions/verify',
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

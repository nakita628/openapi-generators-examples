import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/settings/api/declarative/value',
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        app: v.pipe(v.string(), v.description('ID of the app')),
        formId: v.pipe(v.string(), v.description('ID of the form')),
        fieldId: v.pipe(v.string(), v.description('ID of the field')),
        value: v.pipe(v.object({}), v.description('Value to be saved')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/settings/api/declarative/value-sensitive',
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        app: v.pipe(v.string(), v.description('ID of the app')),
        formId: v.pipe(v.string(), v.description('ID of the form')),
        fieldId: v.pipe(v.string(), v.description('ID of the field')),
        value: v.pipe(v.object({}), v.description('Value to be saved')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/settings/api/declarative/forms',
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postOcsV2PhpAppsUserLdapApiV1ConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ configID: 'string' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler = defineHandler({
  param: { '~standard': type({ configID: type('string').and(/^.*$/) })['~standard'] },
  query: {
    '~standard': type({
      'showPassword?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) })[
      '~standard'
    ],
  },
})

export const putOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler = defineHandler({
  param: { '~standard': type({ configID: type('string').and(/^.*$/) })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ configData: type({ '[string]': type({}) }).describe('New config') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler = defineHandler({
  param: { '~standard': type({ configID: type('string').and(/^.*$/) })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestHandler = defineHandler({
  param: { '~standard': type({ configID: type('string').and(/^.*$/) })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ success: 'boolean', message: 'string' }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyHandler = defineHandler({
  param: { '~standard': type({ configID: type('string').and(/^.*$/) })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ configID: 'string' }) }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionHandler = defineHandler({
  param: { '~standard': type({ configID: 'string', wizardAction: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'loginName?': type('string | null').describe('Login name to test for testLoginName action'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          changes: type({
            '[string]': type(
              type(
                type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('string'),
              ).or(
                type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
            ).or('string[]'),
          }),
          'options?': type({ '[string]': 'string[]' }),
        }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsUserLdapApiV1WizardClearMappingsHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      subject: type("'user' | 'group'").describe('Whether to clear group or user mappings'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

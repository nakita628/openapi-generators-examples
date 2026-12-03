import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesDurationSchema, LicenseTypesLicenseSchema } from '../components'

export const licenseHandler = new Hono()
  .get(
    '/_license',
    sValidator(
      'query',
      v.object({
        accept_enterprise: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        local: v.optional(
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
  .put(
    '/_license',
    sValidator(
      'query',
      v.object({
        acknowledge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          license: LicenseTypesLicenseSchema,
          licenses: v.pipe(
            v.array(LicenseTypesLicenseSchema),
            v.description(
              'A sequence of one or more JSON documents containing the license information.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_license',
    sValidator(
      'query',
      v.object({
        acknowledge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          license: LicenseTypesLicenseSchema,
          licenses: v.pipe(
            v.array(LicenseTypesLicenseSchema),
            v.description(
              'A sequence of one or more JSON documents containing the license information.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_license',
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_license/basic_status', (c) => { throw new Error('Not implemented') })
  .get('/_license/trial_status', (c) => { throw new Error('Not implemented') })
  .post(
    '/_license/start_basic',
    sValidator(
      'query',
      v.object({
        acknowledge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_license/start_trial',
    sValidator(
      'query',
      v.object({
        acknowledge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        type: v.optional(v.string(), 'trial'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

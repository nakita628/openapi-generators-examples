import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesDurationSchema, LicenseTypesLicenseSchema } from '../components'

export const licenseHandler = new Hono()
  .get(
    '/_license',
    sValidator(
      'query',
      type({
        'accept_enterprise?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_license',
    sValidator(
      'query',
      type({
        'acknowledge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'license?': LicenseTypesLicenseSchema,
        'licenses?': type(LicenseTypesLicenseSchema)
          .array()
          .describe('A sequence of one or more JSON documents containing the license information.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_license',
    sValidator(
      'query',
      type({
        'acknowledge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'license?': LicenseTypesLicenseSchema,
        'licenses?': type(LicenseTypesLicenseSchema)
          .array()
          .describe('A sequence of one or more JSON documents containing the license information.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_license',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_license/basic_status', (c) => { throw new Error('Not implemented') })
  .get('/_license/trial_status', (c) => { throw new Error('Not implemented') })
  .post(
    '/_license/start_basic',
    sValidator(
      'query',
      type({
        'acknowledge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_license/start_trial',
    sValidator(
      'query',
      type({
        'acknowledge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'type?': 'string',
        'master_timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

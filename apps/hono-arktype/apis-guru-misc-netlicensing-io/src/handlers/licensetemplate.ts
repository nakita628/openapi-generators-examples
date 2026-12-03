import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const licensetemplateHandler = new Hono()
  .get('/licensetemplate', (c) => { throw new Error('Not implemented') })
  .post(
    '/licensetemplate',
    sValidator(
      'form',
      type({
        active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
          ),
        'automatic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
          ),
        'currency?': type('string').describe(
          'Specifies currency for the License price. Check data types to discover which currencies are supported.',
        ),
        'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
          ),
        'hideLicenses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
          ),
        licenseType: type('string').describe(
          'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
        ),
        'maxSessions?': type('string').describe("Mandatory for 'FLOATING' License Type."),
        name: type('string').describe('License Template name to create License Template object'),
        'number?': type('string').describe(
          'Unique number (across all Products of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
        ),
        'price?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Price for the License. If >0, it must always be accompanied by the currency specification.',
          ),
        productModuleNumber: type('string').describe(
          'Number of Product Module to create License Template object',
        ),
        'quantity?': type('string').describe(
          "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model.",
        ),
        'quota?': type('string').describe("Mandatory for 'Quota' License Model."),
        'timeVolume?': type('string').describe("Mandatory for 'TIMEVOLUME' License Type."),
        'timeVolumePeriod?': type('string').describe("For 'TIMEVOLUME' License Type."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensetemplate/:licenseTemplateNumber',
    sValidator('param', type({ licenseTemplateNumber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensetemplate/:licenseTemplateNumber',
    sValidator('param', type({ licenseTemplateNumber: 'string' })),
    sValidator(
      'form',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
          ),
        'automatic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
          ),
        'currency?': type('string').describe(
          'Specifies currency for the License price. Check data types to discover which currencies are supported.',
        ),
        'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
          ),
        'hideLicenses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
          ),
        'licenseType?': type('string').describe(
          'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
        ),
        'maxSessions?': type('string').describe("Mandatory for 'FLOATING' License Type."),
        'name?': type('string').describe('Name for the Licensed item'),
        'number?': type('string').describe('New License Template number (update).'),
        'price?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Price for the License. If >0, it must always be accompanied by the currency specification.',
          ),
        'quantity?': type('string').describe(
          "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model.",
        ),
        'quota?': type('string').describe("Mandatory for 'Quota' License Model."),
        'timeVolume?': type('string').describe("Mandatory for 'TIMEVOLUME' License Type."),
        'timeVolumePeriod?': type('string').describe("For 'TIMEVOLUME' License Type."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensetemplate/:licenseTemplateNumber',
    sValidator('param', type({ licenseTemplateNumber: 'string' })),
    sValidator(
      'query',
      type({
        'forceCascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

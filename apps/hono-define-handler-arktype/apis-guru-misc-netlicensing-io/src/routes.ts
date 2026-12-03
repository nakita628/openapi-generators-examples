import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LicenseSchema = type({
  'active?': type('boolean').describe(
    "If set to 'false', the License is disabled. License can be re-enabled, but as long as it is disabled, the License is excluded from the validation process.",
  ),
  'currency?': type('string').describe(
    'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation.',
  ),
  'hidden?': type('boolean').describe(
    "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly.",
  ),
  'name?': type('string').describe(
    'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
  ),
  'number?': type('string').describe(
    'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
  ),
  'price?': type('number').describe(
    "'price' for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation.",
  ),
})

export type License = typeof LicenseSchema.infer

export const LicenseTemplateSchema = type({
  'active?': type('boolean').describe(
    "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
  ),
  'automatic?': type('boolean').describe(
    "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
  ),
  'currency?': type('string').describe(
    'Specifies currency for the License price. Check data types to discover which currencies are supported.',
  ),
  'hidden?': type('boolean').describe(
    "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
  ),
  'hiddenLicenses?': type('boolean').describe(
    "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
  ),
  'licenseType?': type("'FEATURE' | 'TIMEVOLUME'").describe(
    'Type of Licenses created from this License Template',
  ),
  'name?': type('string').describe('Name for the Licensed item.'),
  'number?': type('string').describe(
    'Unique number (across all Product of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
  ),
  'price?': type('number').describe(
    "'price' for the License. If >0, it must always be accompanied by the currency specification.",
  ),
})

export type LicenseTemplate = typeof LicenseTemplateSchema.infer

export const LicenseeSchema = type({
  'active?': type('boolean').describe(
    "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled.",
  ),
  'number?': type('string').describe(
    'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee.',
  ),
})

export type Licensee = typeof LicenseeSchema.infer

export const PaymentMethodSchema = type({ 'active?': 'boolean', 'number?': 'string' })

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const ProductSchema = type({
  'active?': type('boolean').describe(
    "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses",
  ),
  'licenseeAutoCreate?': type('boolean').describe(
    "If set to 'true', non-existing Licensees will be created at first validation attempt.",
  ),
  'name?': type('string').describe(
    'Product name. Together with the version identifies the Product for the end customer',
  ),
  'number?': type('string').describe(
    'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
  ),
  'version?': type('string').describe(
    'Product version. Convenience parameter, additional to the Product name.',
  ),
})

export type Product = typeof ProductSchema.infer

export const ProductModuleSchema = type({
  'active?': type('boolean').describe(
    "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
  ),
  'licensingInfo?': type('string').describe(
    'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
  ),
  'name?': type('string').describe(
    'Product Module name that is visible to the end customers in NetLicensing Shop.',
  ),
  'number?': type('string').describe(
    'Unique number (across all Product of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
  ),
})

export type ProductModule = typeof ProductModuleSchema.infer

export const TokenSchema = type({
  'active?': 'boolean',
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'licenseNumber?': 'string',
  'number?': 'string',
  'shopURL?': 'string',
  'tokenType?': 'string',
  'vendorNumber?': 'string',
})

export type Token = typeof TokenSchema.infer

export const TransactionSchema = type({
  'active?': type('string').describe('Always true for the Transactions'),
  'number?': type('string').describe(
    'Unique number (across all Products of a Vendor) that identifies the Transaction. This number is always generated by NetLicensing.',
  ),
  'source?': "'SHOP'",
  'status?': "'CANCELLED' | 'CLOSED' | 'PENDING'",
})

export type Transaction = typeof TransactionSchema.infer

export const DiscountSchema = type({
  'amountPercent?': 'string',
  'currency?': 'string',
  'totalPrice?': 'number',
})

export type Discount = typeof DiscountSchema.infer

export const InfosSchema = type({})

export type Infos = typeof InfosSchema.infer

export const ItemsSchema = type({})

export type Items = typeof ItemsSchema.infer

export const LicensingModelSchema = type({ 'name?': 'string' })

export type LicensingModel = typeof LicensingModelSchema.infer

export const NetlicensingSchema = type({ 'infos?': InfosSchema, 'items?': ItemsSchema })

export type Netlicensing = typeof NetlicensingSchema.infer

export const BasicAuthSecurityScheme = {
  description:
    'HTTP Basic Authentication. Use either `username:password` or `apiKey:token` to authenticate.',
  scheme: 'basic',
  type: 'http',
}

export const getLicenseHandler = defineHandler({
  response: { '~standard': type(NetlicensingSchema).array()['~standard'] },
})

export const postLicenseHandler = defineHandler({
  form: {
    '~standard': type({
      active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'currency?': type('string').describe(
        'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
      ),
      'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
        ),
      licenseTemplateNumber: 'string',
      licenseeNumber: 'string',
      'name?': type('string').describe(
        'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
      ),
      'number?': 'string',
      'parentfeature?': type('string').describe(
        "Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model",
      ),
      'price?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Price for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
        ),
      'quantity?': type('string').describe("Mandatory for 'Pay-per-Use' License Model."),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("Mandatory for 'TIMEVOLUME' License Type."),
      'timeVolume?': type('string').describe("Mandatory for 'TIMEVOLUME' License Type."),
      'timeVolumePeriod?': type('string').describe("For 'TIMEVOLUME' License Type."),
      'usedQuantity?': type('string').describe("Mandatory for 'Pay-per-Use' License Model."),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getLicenseLicenseNumberHandler = defineHandler({
  param: { '~standard': type({ licenseNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const postLicenseLicenseNumberHandler = defineHandler({
  param: { '~standard': type({ licenseNumber: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'currency?': type('string').describe(
        'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
      ),
      'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
        ),
      'name?': type('string').describe(
        'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
      ),
      'number?': type('string').describe(
        'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
      ),
      'parentfeature?': 'string',
      'price?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Price for the License. If > 0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
        ),
      'quantity?': type('string').describe("Mandatory for 'Pay-per-Use' License Model."),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("For 'TIMEVOLUME' License type"),
      'timeVolume?': type('string').describe("Mandatory for 'TIMEVOLUME' License Type."),
      'timeVolumePeriod?': type('string').describe("For 'TIMEVOLUME' License Type."),
      'usedQuantity?': type('string').describe("Mandatory for 'Pay-per-Use' License Model."),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const deleteLicenseLicenseNumberHandler = defineHandler({
  param: { '~standard': type({ licenseNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getLicenseeHandler = defineHandler({
  response: { '~standard': type(NetlicensingSchema).array()['~standard'] },
})

export const postLicenseeHandler = defineHandler({
  form: {
    '~standard': type({
      active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
        ),
      'markedForTransfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Mark Licensee for transfer.'),
      'name?': 'string',
      'number?': type('string').describe(
        'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
      ),
      productNumber: type('string').describe("'productNumber' to assign new Licensee object"),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getLicenseeLicenseeNumberHandler = defineHandler({
  param: { '~standard': type({ licenseeNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const postLicenseeLicenseeNumberHandler = defineHandler({
  param: { '~standard': type({ licenseeNumber: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
        ),
      'markedForTransfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Mark Licensee for transfer.'),
      'name?': 'string',
      'number?': type('string').describe('New Licensee number (update).'),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const deleteLicenseeLicenseeNumberHandler = defineHandler({
  param: { '~standard': type({ licenseeNumber: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forceCascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const postLicenseeLicenseeNumberTransferHandler = defineHandler({
  param: { '~standard': type({ licenseeNumber: 'string' })['~standard'] },
  form: {
    '~standard': type({
      sourceLicenseeNumber: type('string').describe(
        'Licensee number which Licenses to be transferred',
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const postLicenseeLicenseeNumberValidateHandler = defineHandler({
  param: { '~standard': type({ licenseeNumber: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'action?': type("'checkOut' | 'checkIn'").describe(
        "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
      ),
      'licenseeName?': type('string').describe(
        'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
      ),
      'nodeSecret?': type('string').describe(
        "'Node-Locked' licensing model: specifies unique secret",
      ),
      'productModuleNumber?': type('string').describe(
        "'Node-Locked' licensing model: product module number",
      ),
      'productNumber?': type('string').describe(
        "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
      ),
      'sessionId?': type('string').describe(
        "'Floating' licensing model: specifies unique session identifier",
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getLicensetemplateHandler = defineHandler({
  response: { '~standard': type(NetlicensingSchema).array()['~standard'] },
})

export const postLicensetemplateHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: { '~standard': type({ licenseTemplateNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const postLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: { '~standard': type({ licenseTemplateNumber: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const deleteLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: { '~standard': type({ licenseTemplateNumber: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forceCascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getPaymentmethodHandler = defineHandler({
  response: { '~standard': type(NetlicensingSchema).array()['~standard'] },
})

export const getPaymentmethodPaymentMethodNumberHandler = defineHandler({
  param: { '~standard': type({ paymentMethodNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const postPaymentmethodPaymentMethodNumberHandler = defineHandler({
  param: { '~standard': type({ paymentMethodNumber: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("If set to 'false', the Payment Method is disabled."),
      'paypal.subject?': type('string').describe(
        'The e-mail address of the PayPal account for which you are making the API calls.',
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getProductHandler = defineHandler({
  response: { '~standard': type(NetlicensingSchema).array()['~standard'] },
})

export const postProductHandler = defineHandler({
  form: {
    '~standard': type({
      active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
        ),
      'description?': type('string').describe('Product description.'),
      'licenseeAutoCreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
        ),
      'licensingInfo?': type('string').describe('Licensing information.'),
      name: type('string').describe(
        'Product name. Together with the version identifies the Product for the end customer.',
      ),
      'number?': type('string').describe(
        'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
      ),
      'vatMode?': type("'GROSS' | 'NET'").describe(
        'Vat mode for Product. Supported types: GROSS, NET',
      ),
      version: type('string').describe(
        'Product version. Convenience parameter, additional to the Product name.',
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getProductProductNumberHandler = defineHandler({
  param: { '~standard': type({ productNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const postProductProductNumberHandler = defineHandler({
  param: { '~standard': type({ productNumber: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
        ),
      'description?': type('string').describe('Product description.'),
      'licenseeAutoCreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
        ),
      'licensingInfo?': type('string').describe('Licensing information.'),
      'name?': type('string').describe(
        'Product name. Together with the version identifies the Product for the end customer.',
      ),
      'number?': type('string').describe('New Product number (update)'),
      'vatMode?': type("'GROSS' | 'NET'").describe(
        'Vat mode for Product. Supported types: GROSS, NET',
      ),
      'version?': type('string').describe(
        'Product version. Convenience parameter, additional to the Product name.',
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const deleteProductProductNumberHandler = defineHandler({
  param: { '~standard': type({ productNumber: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forceCascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getProductmoduleHandler = defineHandler({
  response: { '~standard': type(NetlicensingSchema).array()['~standard'] },
})

export const postProductmoduleHandler = defineHandler({
  form: {
    '~standard': type({
      active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
        ),
      'licenseTemplate?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'TIMEVOLUME' | 'FEATURE'").array(),
        )
        .describe("License Template. Mandatory for 'Try &amp; Buy' licensing model."),
      licensingModel: type('string').describe(
        'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      ),
      'maxCheckoutValidity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("Maximum checkout validity (days). Mandatory for 'Floating' licensing model."),
      name: type('string').describe(
        'Product Module name that is visible to the end customers in NetLicensing Shop.',
      ),
      'nodeSecretMode?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'PREDEFINED' | 'CLIENT'").array(),
        )
        .describe("Secret Mode. Mandatory for 'Node-Locked' licensing model."),
      'number?': type('string').describe(
        'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      ),
      productNumber: type('string').describe(
        'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      ),
      'redThreshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("Remaining time volume for red level. Mandatory for 'Rental' licensing model."),
      'yellowThreshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
        ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getProductmoduleProductModuleNumberHandler = defineHandler({
  param: { '~standard': type({ productModuleNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const postProductmoduleProductModuleNumberHandler = defineHandler({
  param: { '~standard': type({ productModuleNumber: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
        ),
      'licenseTemplate?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'TIMEVOLUME' | 'FEATURE'").array(),
        )
        .describe("License Template. Mandatory for 'Try &amp; Buy' licensing model."),
      'licensingModel?': type('string').describe(
        'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      ),
      'maxCheckoutValidity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("Maximum checkout validity (days). Mandatory for 'Floating' licensing model."),
      'name?': type('string').describe(
        'Product Module name that is visible to the end customers in NetLicensing Shop.',
      ),
      'nodeSecretMode?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'PREDEFINED' | 'CLIENT'").array(),
        )
        .describe("Secret Mode. Mandatory for 'Node-Locked' licensing model."),
      'number?': type('string').describe('New Product Module number (update).'),
      'redThreshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("Remaining time volume for red level. Mandatory for 'Rental' licensing model."),
      'yellowThreshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
        ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const deleteProductmoduleProductModuleNumberHandler = defineHandler({
  param: { '~standard': type({ productModuleNumber: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forceCascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getTokenHandler = defineHandler({
  response: { '~standard': type(NetlicensingSchema).array()['~standard'] },
})

export const postTokenHandler = defineHandler({
  form: {
    '~standard': type({
      'action?': type("'licenseeLogin'").describe(
        'For <i>type=ACTION</i> only; defines token action to be perfromed',
      ),
      'apiKeyRole?': type(
        "'ROLE_APIKEY_LICENSEE' | 'ROLE_APIKEY_ANALYTICS' | 'ROLE_APIKEY_OPERATION' | 'ROLE_APIKEY_MAINTENANCE' | 'ROLE_APIKEY_ADMIN'",
      ).describe(
        'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
      ),
      'cancelURL?': type('string').describe(
        'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
      ),
      'cancelURLTitle?': type('string').describe(
        'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
      ),
      'licenseTemplateNumber?': type('string').describe(
        'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
      ),
      'licenseeNumber?': type('string').describe(
        'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
      ),
      'predefinedShoppingItem?': type('string').describe(
        'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
      ),
      'privateKey?': type('string').describe(
        'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
      ),
      'productNumber?': type('string').describe(
        'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
      ),
      'successURL?': type('string').describe(
        'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
      ),
      'successURLTitle?': type('string').describe(
        'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
      ),
      tokenType: type("'DEFAULT' | 'SHOP' | 'APIKEY'").describe('Token type to be generated'),
      'type?': type("'ACTION'").describe(
        'For <i>tokenType=DEFAULT</i> only; action type to be set',
      ),
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getTokenTokenNumberHandler = defineHandler({
  param: { '~standard': type({ tokenNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const deleteTokenTokenNumberHandler = defineHandler({
  param: { '~standard': type({ tokenNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getTransactionHandler = defineHandler({
  response: { '~standard': type(NetlicensingSchema).array()['~standard'] },
})

export const postTransactionHandler = defineHandler({
  form: {
    '~standard': type({
      active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Always 'true' for Transactions"),
      'dateClosed?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'dateCreated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'licenseeNumber?': 'string',
      'number?': type('string').describe(
        'Unique number (across all Products of a Vendor) that identifies the Transaction',
      ),
      'paymentMethod?': 'string',
      source: type("'SHOP'").describe('AUTO Transaction for internal use only'),
      status: "'CANCELLED' | 'CLOSED' | 'PENDING'",
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getTransactionTransactionNumberHandler = defineHandler({
  param: { '~standard': type({ transactionNumber: 'string' })['~standard'] },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const postTransactionTransactionNumberHandler = defineHandler({
  param: { '~standard': type({ transactionNumber: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Always 'true' for Transactions"),
      'dateClosed?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'dateCreated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'number?': type('string').describe(
        'Unique number (across all Products of a Vendor) that identifies the Transaction',
      ),
      'paymentMethod?': 'string',
      'source?': type("'SHOP'").describe('AUTO Transaction for internal use only'),
      'status?': "'CANCELLED' | 'CLOSED' | 'PENDING'",
    })['~standard'],
  },
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getUtilityLicenseTypesHandler = defineHandler({
  response: { '~standard': NetlicensingSchema['~standard'] },
})

export const getUtilityLicensingModelsHandler = defineHandler({
  response: { '~standard': NetlicensingSchema['~standard'] },
})

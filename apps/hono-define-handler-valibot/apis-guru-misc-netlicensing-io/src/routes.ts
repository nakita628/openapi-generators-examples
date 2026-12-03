import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LicenseSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'false', the License is disabled. License can be re-enabled, but as long as it is disabled, the License is excluded from the validation process.",
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation.',
      ),
    ),
    hidden: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly.",
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
      ),
    ),
    number: v.pipe(
      v.string(),
      v.description(
        'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
      ),
    ),
    price: v.pipe(
      v.number(),
      v.description(
        "'price' for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation.",
      ),
    ),
  }),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const LicenseTemplateSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
      ),
    ),
    automatic: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'Specifies currency for the License price. Check data types to discover which currencies are supported.',
      ),
    ),
    hidden: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
      ),
    ),
    hiddenLicenses: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
      ),
    ),
    licenseType: v.pipe(
      v.picklist(['FEATURE', 'TIMEVOLUME']),
      v.description('Type of Licenses created from this License Template'),
    ),
    name: v.pipe(v.string(), v.description('Name for the Licensed item.')),
    number: v.pipe(
      v.string(),
      v.description(
        'Unique number (across all Product of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
      ),
    ),
    price: v.pipe(
      v.number(),
      v.description(
        "'price' for the License. If >0, it must always be accompanied by the currency specification.",
      ),
    ),
  }),
)

export type LicenseTemplate = v.InferOutput<typeof LicenseTemplateSchema>

export const LicenseeSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled.",
      ),
    ),
    number: v.pipe(
      v.string(),
      v.description(
        'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee.',
      ),
    ),
  }),
)

export type Licensee = v.InferOutput<typeof LicenseeSchema>

export const PaymentMethodSchema = v.partial(v.object({ active: v.boolean(), number: v.string() }))

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const ProductSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses",
      ),
    ),
    licenseeAutoCreate: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'true', non-existing Licensees will be created at first validation attempt.",
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Product name. Together with the version identifies the Product for the end customer',
      ),
    ),
    number: v.pipe(
      v.string(),
      v.description(
        'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      ),
    ),
    version: v.pipe(
      v.string(),
      v.description('Product version. Convenience parameter, additional to the Product name.'),
    ),
  }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductModuleSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
      ),
    ),
    licensingInfo: v.pipe(
      v.string(),
      v.description(
        'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Product Module name that is visible to the end customers in NetLicensing Shop.',
      ),
    ),
    number: v.pipe(
      v.string(),
      v.description(
        'Unique number (across all Product of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      ),
    ),
  }),
)

export type ProductModule = v.InferOutput<typeof ProductModuleSchema>

export const TokenSchema = v.partial(
  v.object({
    active: v.boolean(),
    expirationTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    licenseNumber: v.string(),
    number: v.string(),
    shopURL: v.string(),
    tokenType: v.string(),
    vendorNumber: v.string(),
  }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const TransactionSchema = v.partial(
  v.object({
    active: v.pipe(v.string(), v.description('Always true for the Transactions')),
    number: v.pipe(
      v.string(),
      v.description(
        'Unique number (across all Products of a Vendor) that identifies the Transaction. This number is always generated by NetLicensing.',
      ),
    ),
    source: v.literal('SHOP'),
    status: v.picklist(['CANCELLED', 'CLOSED', 'PENDING']),
  }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const DiscountSchema = v.partial(
  v.object({ amountPercent: v.string(), currency: v.string(), totalPrice: v.number() }),
)

export type Discount = v.InferOutput<typeof DiscountSchema>

export const InfosSchema = v.partial(v.object({}))

export type Infos = v.InferOutput<typeof InfosSchema>

export const ItemsSchema = v.partial(v.object({}))

export type Items = v.InferOutput<typeof ItemsSchema>

export const LicensingModelSchema = v.partial(v.object({ name: v.string() }))

export type LicensingModel = v.InferOutput<typeof LicensingModelSchema>

export const NetlicensingSchema = v.partial(v.object({ infos: InfosSchema, items: ItemsSchema }))

export type Netlicensing = v.InferOutput<typeof NetlicensingSchema>

export const BasicAuthSecurityScheme = {
  description:
    'HTTP Basic Authentication. Use either `username:password` or `apiKey:token` to authenticate.',
  scheme: 'basic',
  type: 'http',
}

export const getLicenseHandler = defineHandler({ response: v.array(NetlicensingSchema) })

export const postLicenseHandler = defineHandler({
  form: v.object({
    active: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
        ),
      ),
    ),
    hidden: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
        ),
      ),
    ),
    licenseTemplateNumber: v.string(),
    licenseeNumber: v.string(),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
        ),
      ),
    ),
    number: v.optional(v.string()),
    parentfeature: v.optional(
      v.pipe(
        v.string(),
        v.description("Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model"),
      ),
    ),
    price: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          'Price for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
        ),
      ),
    ),
    quantity: v.optional(
      v.pipe(v.string(), v.description("Mandatory for 'Pay-per-Use' License Model.")),
    ),
    startDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Mandatory for 'TIMEVOLUME' License Type."),
      ),
    ),
    timeVolume: v.optional(
      v.pipe(v.string(), v.description("Mandatory for 'TIMEVOLUME' License Type.")),
    ),
    timeVolumePeriod: v.optional(
      v.pipe(v.string(), v.description("For 'TIMEVOLUME' License Type.")),
    ),
    usedQuantity: v.optional(
      v.pipe(v.string(), v.description("Mandatory for 'Pay-per-Use' License Model.")),
    ),
  }),
  response: NetlicensingSchema,
})

export const getLicenseLicenseNumberHandler = defineHandler({
  param: v.object({ licenseNumber: v.string() }),
  response: NetlicensingSchema,
})

export const postLicenseLicenseNumberHandler = defineHandler({
  param: v.object({ licenseNumber: v.string() }),
  form: v.partial(
    v.object({
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
        ),
      ),
      hidden: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
        ),
      ),
      number: v.pipe(
        v.string(),
        v.description(
          'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
        ),
      ),
      parentfeature: v.string(),
      price: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          'Price for the License. If > 0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
        ),
      ),
      quantity: v.pipe(v.string(), v.description("Mandatory for 'Pay-per-Use' License Model.")),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("For 'TIMEVOLUME' License type"),
      ),
      timeVolume: v.pipe(v.string(), v.description("Mandatory for 'TIMEVOLUME' License Type.")),
      timeVolumePeriod: v.pipe(v.string(), v.description("For 'TIMEVOLUME' License Type.")),
      usedQuantity: v.pipe(v.string(), v.description("Mandatory for 'Pay-per-Use' License Model.")),
    }),
  ),
  response: NetlicensingSchema,
})

export const deleteLicenseLicenseNumberHandler = defineHandler({
  param: v.object({ licenseNumber: v.string() }),
  response: NetlicensingSchema,
})

export const getLicenseeHandler = defineHandler({ response: v.array(NetlicensingSchema) })

export const postLicenseeHandler = defineHandler({
  form: v.object({
    active: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description(
        "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
      ),
    ),
    markedForTransfer: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Mark Licensee for transfer.'),
      ),
    ),
    name: v.optional(v.string()),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
        ),
      ),
    ),
    productNumber: v.pipe(
      v.string(),
      v.description("'productNumber' to assign new Licensee object"),
    ),
  }),
  response: NetlicensingSchema,
})

export const getLicenseeLicenseeNumberHandler = defineHandler({
  param: v.object({ licenseeNumber: v.string() }),
  response: NetlicensingSchema,
})

export const postLicenseeLicenseeNumberHandler = defineHandler({
  param: v.object({ licenseeNumber: v.string() }),
  form: v.partial(
    v.object({
      active: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
        ),
      ),
      markedForTransfer: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Mark Licensee for transfer.'),
      ),
      name: v.string(),
      number: v.pipe(v.string(), v.description('New Licensee number (update).')),
    }),
  ),
  response: NetlicensingSchema,
})

export const deleteLicenseeLicenseeNumberHandler = defineHandler({
  param: v.object({ licenseeNumber: v.string() }),
  query: v.partial(
    v.object({
      forceCascade: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: NetlicensingSchema,
})

export const postLicenseeLicenseeNumberTransferHandler = defineHandler({
  param: v.object({ licenseeNumber: v.string() }),
  form: v.object({
    sourceLicenseeNumber: v.pipe(
      v.string(),
      v.description('Licensee number which Licenses to be transferred'),
    ),
  }),
  response: NetlicensingSchema,
})

export const postLicenseeLicenseeNumberValidateHandler = defineHandler({
  param: v.object({ licenseeNumber: v.string() }),
  form: v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['checkOut', 'checkIn']),
        v.description(
          "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
        ),
      ),
      licenseeName: v.pipe(
        v.string(),
        v.description(
          'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
        ),
      ),
      nodeSecret: v.pipe(
        v.string(),
        v.description("'Node-Locked' licensing model: specifies unique secret"),
      ),
      productModuleNumber: v.pipe(
        v.string(),
        v.description("'Node-Locked' licensing model: product module number"),
      ),
      productNumber: v.pipe(
        v.string(),
        v.description(
          "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
        ),
      ),
      sessionId: v.pipe(
        v.string(),
        v.description("'Floating' licensing model: specifies unique session identifier"),
      ),
    }),
  ),
  response: NetlicensingSchema,
})

export const getLicensetemplateHandler = defineHandler({ response: v.array(NetlicensingSchema) })

export const postLicensetemplateHandler = defineHandler({
  form: v.object({
    active: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description(
        "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
      ),
    ),
    automatic: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
        ),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies currency for the License price. Check data types to discover which currencies are supported.',
        ),
      ),
    ),
    hidden: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
        ),
      ),
    ),
    hideLicenses: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
        ),
      ),
    ),
    licenseType: v.pipe(
      v.string(),
      v.description(
        'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
      ),
    ),
    maxSessions: v.optional(
      v.pipe(v.string(), v.description("Mandatory for 'FLOATING' License Type.")),
    ),
    name: v.pipe(
      v.string(),
      v.description('License Template name to create License Template object'),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique number (across all Products of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
        ),
      ),
    ),
    price: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          'Price for the License. If >0, it must always be accompanied by the currency specification.',
        ),
      ),
    ),
    productModuleNumber: v.pipe(
      v.string(),
      v.description('Number of Product Module to create License Template object'),
    ),
    quantity: v.optional(
      v.pipe(
        v.string(),
        v.description("Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model."),
      ),
    ),
    quota: v.optional(v.pipe(v.string(), v.description("Mandatory for 'Quota' License Model."))),
    timeVolume: v.optional(
      v.pipe(v.string(), v.description("Mandatory for 'TIMEVOLUME' License Type.")),
    ),
    timeVolumePeriod: v.optional(
      v.pipe(v.string(), v.description("For 'TIMEVOLUME' License Type.")),
    ),
  }),
  response: NetlicensingSchema,
})

export const getLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: v.object({ licenseTemplateNumber: v.string() }),
  response: NetlicensingSchema,
})

export const postLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: v.object({ licenseTemplateNumber: v.string() }),
  form: v.partial(
    v.object({
      active: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
        ),
      ),
      automatic: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
        ),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'Specifies currency for the License price. Check data types to discover which currencies are supported.',
        ),
      ),
      hidden: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
        ),
      ),
      hideLicenses: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
        ),
      ),
      licenseType: v.pipe(
        v.string(),
        v.description(
          'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
        ),
      ),
      maxSessions: v.pipe(v.string(), v.description("Mandatory for 'FLOATING' License Type.")),
      name: v.pipe(v.string(), v.description('Name for the Licensed item')),
      number: v.pipe(v.string(), v.description('New License Template number (update).')),
      price: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          'Price for the License. If >0, it must always be accompanied by the currency specification.',
        ),
      ),
      quantity: v.pipe(
        v.string(),
        v.description("Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model."),
      ),
      quota: v.pipe(v.string(), v.description("Mandatory for 'Quota' License Model.")),
      timeVolume: v.pipe(v.string(), v.description("Mandatory for 'TIMEVOLUME' License Type.")),
      timeVolumePeriod: v.pipe(v.string(), v.description("For 'TIMEVOLUME' License Type.")),
    }),
  ),
  response: NetlicensingSchema,
})

export const deleteLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: v.object({ licenseTemplateNumber: v.string() }),
  query: v.partial(
    v.object({
      forceCascade: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: NetlicensingSchema,
})

export const getPaymentmethodHandler = defineHandler({ response: v.array(NetlicensingSchema) })

export const getPaymentmethodPaymentMethodNumberHandler = defineHandler({
  param: v.object({ paymentMethodNumber: v.string() }),
  response: NetlicensingSchema,
})

export const postPaymentmethodPaymentMethodNumberHandler = defineHandler({
  param: v.object({ paymentMethodNumber: v.string() }),
  form: v.partial(
    v.object({
      active: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description("If set to 'false', the Payment Method is disabled."),
      ),
      'paypal.subject': v.pipe(
        v.string(),
        v.description(
          'The e-mail address of the PayPal account for which you are making the API calls.',
        ),
      ),
    }),
  ),
  response: NetlicensingSchema,
})

export const getProductHandler = defineHandler({ response: v.array(NetlicensingSchema) })

export const postProductHandler = defineHandler({
  form: v.object({
    active: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description(
        "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Product description.'))),
    licenseeAutoCreate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
        ),
      ),
    ),
    licensingInfo: v.optional(v.pipe(v.string(), v.description('Licensing information.'))),
    name: v.pipe(
      v.string(),
      v.description(
        'Product name. Together with the version identifies the Product for the end customer.',
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
        ),
      ),
    ),
    vatMode: v.optional(
      v.pipe(
        v.picklist(['GROSS', 'NET']),
        v.description('Vat mode for Product. Supported types: GROSS, NET'),
      ),
    ),
    version: v.pipe(
      v.string(),
      v.description('Product version. Convenience parameter, additional to the Product name.'),
    ),
  }),
  response: NetlicensingSchema,
})

export const getProductProductNumberHandler = defineHandler({
  param: v.object({ productNumber: v.string() }),
  response: NetlicensingSchema,
})

export const postProductProductNumberHandler = defineHandler({
  param: v.object({ productNumber: v.string() }),
  form: v.partial(
    v.object({
      active: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
        ),
      ),
      description: v.pipe(v.string(), v.description('Product description.')),
      licenseeAutoCreate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
        ),
      ),
      licensingInfo: v.pipe(v.string(), v.description('Licensing information.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Product name. Together with the version identifies the Product for the end customer.',
        ),
      ),
      number: v.pipe(v.string(), v.description('New Product number (update)')),
      vatMode: v.pipe(
        v.picklist(['GROSS', 'NET']),
        v.description('Vat mode for Product. Supported types: GROSS, NET'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Product version. Convenience parameter, additional to the Product name.'),
      ),
    }),
  ),
  response: NetlicensingSchema,
})

export const deleteProductProductNumberHandler = defineHandler({
  param: v.object({ productNumber: v.string() }),
  query: v.partial(
    v.object({
      forceCascade: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: NetlicensingSchema,
})

export const getProductmoduleHandler = defineHandler({ response: v.array(NetlicensingSchema) })

export const postProductmoduleHandler = defineHandler({
  form: v.object({
    active: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description(
        "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
      ),
    ),
    licenseTemplate: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['TIMEVOLUME', 'FEATURE']), 'TIMEVOLUME')),
        ),
        v.description("License Template. Mandatory for 'Try &amp; Buy' licensing model."),
      ),
    ),
    licensingModel: v.pipe(
      v.string(),
      v.description(
        'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      ),
    ),
    maxCheckoutValidity: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Product Module name that is visible to the end customers in NetLicensing Shop.',
      ),
    ),
    nodeSecretMode: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['PREDEFINED', 'CLIENT']), 'PREDEFINED')),
        ),
        v.description("Secret Mode. Mandatory for 'Node-Locked' licensing model."),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
        ),
      ),
    ),
    productNumber: v.pipe(
      v.string(),
      v.description(
        'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      ),
    ),
    redThreshold: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
        ),
      ),
    ),
    yellowThreshold: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
        ),
      ),
    ),
  }),
  response: NetlicensingSchema,
})

export const getProductmoduleProductModuleNumberHandler = defineHandler({
  param: v.object({ productModuleNumber: v.string() }),
  response: NetlicensingSchema,
})

export const postProductmoduleProductModuleNumberHandler = defineHandler({
  param: v.object({ productModuleNumber: v.string() }),
  form: v.partial(
    v.object({
      active: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
        ),
      ),
      licenseTemplate: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['TIMEVOLUME', 'FEATURE']), 'TIMEVOLUME')),
        ),
        v.description("License Template. Mandatory for 'Try &amp; Buy' licensing model."),
      ),
      licensingModel: v.pipe(
        v.string(),
        v.description(
          'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
        ),
      ),
      maxCheckoutValidity: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Product Module name that is visible to the end customers in NetLicensing Shop.',
        ),
      ),
      nodeSecretMode: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['PREDEFINED', 'CLIENT']), 'PREDEFINED')),
        ),
        v.description("Secret Mode. Mandatory for 'Node-Locked' licensing model."),
      ),
      number: v.pipe(v.string(), v.description('New Product Module number (update).')),
      redThreshold: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
        ),
      ),
      yellowThreshold: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
        ),
      ),
    }),
  ),
  response: NetlicensingSchema,
})

export const deleteProductmoduleProductModuleNumberHandler = defineHandler({
  param: v.object({ productModuleNumber: v.string() }),
  query: v.partial(
    v.object({
      forceCascade: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: NetlicensingSchema,
})

export const getTokenHandler = defineHandler({ response: v.array(NetlicensingSchema) })

export const postTokenHandler = defineHandler({
  form: v.object({
    action: v.optional(
      v.pipe(
        v.literal('licenseeLogin'),
        v.description('For <i>type=ACTION</i> only; defines token action to be perfromed'),
      ),
    ),
    apiKeyRole: v.optional(
      v.pipe(
        v.picklist([
          'ROLE_APIKEY_LICENSEE',
          'ROLE_APIKEY_ANALYTICS',
          'ROLE_APIKEY_OPERATION',
          'ROLE_APIKEY_MAINTENANCE',
          'ROLE_APIKEY_ADMIN',
        ]),
        v.description(
          'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
        ),
      ),
    ),
    cancelURL: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
        ),
      ),
    ),
    cancelURLTitle: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
        ),
      ),
    ),
    licenseTemplateNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
        ),
      ),
    ),
    licenseeNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
        ),
      ),
    ),
    predefinedShoppingItem: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
        ),
      ),
    ),
    privateKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
        ),
      ),
    ),
    productNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
        ),
      ),
    ),
    successURL: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
        ),
      ),
    ),
    successURLTitle: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
        ),
      ),
    ),
    tokenType: v.pipe(
      v.picklist(['DEFAULT', 'SHOP', 'APIKEY']),
      v.description('Token type to be generated'),
    ),
    type: v.optional(
      v.pipe(
        v.literal('ACTION'),
        v.description('For <i>tokenType=DEFAULT</i> only; action type to be set'),
      ),
    ),
  }),
  response: NetlicensingSchema,
})

export const getTokenTokenNumberHandler = defineHandler({
  param: v.object({ tokenNumber: v.string() }),
  response: NetlicensingSchema,
})

export const deleteTokenTokenNumberHandler = defineHandler({
  param: v.object({ tokenNumber: v.string() }),
  response: NetlicensingSchema,
})

export const getTransactionHandler = defineHandler({ response: v.array(NetlicensingSchema) })

export const postTransactionHandler = defineHandler({
  form: v.object({
    active: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description("Always 'true' for Transactions"),
    ),
    dateClosed: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateCreated: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    licenseeNumber: v.optional(v.string()),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique number (across all Products of a Vendor) that identifies the Transaction',
        ),
      ),
    ),
    paymentMethod: v.optional(v.string()),
    source: v.pipe(v.literal('SHOP'), v.description('AUTO Transaction for internal use only')),
    status: v.picklist(['CANCELLED', 'CLOSED', 'PENDING']),
  }),
  response: NetlicensingSchema,
})

export const getTransactionTransactionNumberHandler = defineHandler({
  param: v.object({ transactionNumber: v.string() }),
  response: NetlicensingSchema,
})

export const postTransactionTransactionNumberHandler = defineHandler({
  param: v.object({ transactionNumber: v.string() }),
  form: v.partial(
    v.object({
      active: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description("Always 'true' for Transactions"),
      ),
      dateClosed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dateCreated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      number: v.pipe(
        v.string(),
        v.description(
          'Unique number (across all Products of a Vendor) that identifies the Transaction',
        ),
      ),
      paymentMethod: v.string(),
      source: v.pipe(v.literal('SHOP'), v.description('AUTO Transaction for internal use only')),
      status: v.picklist(['CANCELLED', 'CLOSED', 'PENDING']),
    }),
  ),
  response: NetlicensingSchema,
})

export const getUtilityLicenseTypesHandler = defineHandler({ response: NetlicensingSchema })

export const getUtilityLicensingModelsHandler = defineHandler({ response: NetlicensingSchema })

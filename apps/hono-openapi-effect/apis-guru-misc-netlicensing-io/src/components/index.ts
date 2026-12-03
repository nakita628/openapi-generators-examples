import { Schema } from 'effect'

export const LicenseSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'false', the License is disabled. License can be re-enabled, but as long as it is disabled, the License is excluded from the validation process.",
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation.',
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
    }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "'price' for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation.",
    }),
  ),
}).annotate({ identifier: 'License' })

export type License = Schema.Schema.Type<typeof LicenseSchema>

export const LicenseTemplateSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
    }),
  ),
  automatic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies currency for the License price. Check data types to discover which currencies are supported.',
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
    }),
  ),
  hiddenLicenses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
    }),
  ),
  licenseType: Schema.optionalKey(
    Schema.Literals(['FEATURE', 'TIMEVOLUME']).annotate({
      description: 'Type of Licenses created from this License Template',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name for the Licensed item.' })),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique number (across all Product of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
    }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "'price' for the License. If >0, it must always be accompanied by the currency specification.",
    }),
  ),
}).annotate({ identifier: 'LicenseTemplate' })

export type LicenseTemplate = Schema.Schema.Type<typeof LicenseTemplateSchema>

export const LicenseeSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled.",
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee.',
    }),
  ),
}).annotate({ identifier: 'Licensee' })

export type Licensee = Schema.Schema.Type<typeof LicenseeSchema>

export const PaymentMethodSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PaymentMethod' })

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const ProductSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses",
    }),
  ),
  licenseeAutoCreate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'true', non-existing Licensees will be created at first validation attempt.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Product name. Together with the version identifies the Product for the end customer',
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Product version. Convenience parameter, additional to the Product name.',
    }),
  ),
}).annotate({ identifier: 'Product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductModuleSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
    }),
  ),
  licensingInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Product Module name that is visible to the end customers in NetLicensing Shop.',
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique number (across all Product of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
    }),
  ),
}).annotate({ identifier: 'ProductModule' })

export type ProductModule = Schema.Schema.Type<typeof ProductModuleSchema>

export const TokenSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  licenseNumber: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.String),
  shopURL: Schema.optionalKey(Schema.String),
  tokenType: Schema.optionalKey(Schema.String),
  vendorNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Token' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const TransactionSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.String.annotate({ description: 'Always true for the Transactions' }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique number (across all Products of a Vendor) that identifies the Transaction. This number is always generated by NetLicensing.',
    }),
  ),
  source: Schema.optionalKey(Schema.Literal('SHOP')),
  status: Schema.optionalKey(Schema.Literals(['CANCELLED', 'CLOSED', 'PENDING'])),
}).annotate({ identifier: 'Transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const DiscountSchema = Schema.Struct({
  amountPercent: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(Schema.String),
  totalPrice: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'discount' })

export type Discount = Schema.Schema.Type<typeof DiscountSchema>

export const InfosSchema = Schema.Struct({}).annotate({ identifier: 'infos' })

export type Infos = Schema.Schema.Type<typeof InfosSchema>

export const ItemsSchema = Schema.Struct({}).annotate({ identifier: 'items' })

export type Items = Schema.Schema.Type<typeof ItemsSchema>

export const LicensingModelSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'licensingModel' })

export type LicensingModel = Schema.Schema.Type<typeof LicensingModelSchema>

export const NetlicensingSchema = Schema.Struct({
  infos: Schema.optionalKey(InfosSchema),
  items: Schema.optionalKey(ItemsSchema),
}).annotate({ identifier: 'netlicensing' })

export type Netlicensing = Schema.Schema.Type<typeof NetlicensingSchema>

export const BasicAuthSecurityScheme = {
  description:
    'HTTP Basic Authentication. Use either `username:password` or `apiKey:token` to authenticate.',
  scheme: 'basic',
  type: 'http',
}

import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'License' })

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
}).configure({ ref: 'LicenseTemplate' })

export type LicenseTemplate = typeof LicenseTemplateSchema.infer

export const LicenseeSchema = type({
  'active?': type('boolean').describe(
    "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled.",
  ),
  'number?': type('string').describe(
    'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee.',
  ),
}).configure({ ref: 'Licensee' })

export type Licensee = typeof LicenseeSchema.infer

export const PaymentMethodSchema = type({ 'active?': 'boolean', 'number?': 'string' }).configure({
  ref: 'PaymentMethod',
})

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
}).configure({ ref: 'Product' })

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
}).configure({ ref: 'ProductModule' })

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
}).configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const TransactionSchema = type({
  'active?': type('string').describe('Always true for the Transactions'),
  'number?': type('string').describe(
    'Unique number (across all Products of a Vendor) that identifies the Transaction. This number is always generated by NetLicensing.',
  ),
  'source?': "'SHOP'",
  'status?': "'CANCELLED' | 'CLOSED' | 'PENDING'",
}).configure({ ref: 'Transaction' })

export type Transaction = typeof TransactionSchema.infer

export const DiscountSchema = type({
  'amountPercent?': 'string',
  'currency?': 'string',
  'totalPrice?': 'number',
}).configure({ ref: 'discount' })

export type Discount = typeof DiscountSchema.infer

export const InfosSchema = type({}).configure({ ref: 'infos' })

export type Infos = typeof InfosSchema.infer

export const ItemsSchema = type({}).configure({ ref: 'items' })

export type Items = typeof ItemsSchema.infer

export const LicensingModelSchema = type({ 'name?': 'string' }).configure({ ref: 'licensingModel' })

export type LicensingModel = typeof LicensingModelSchema.infer

export const NetlicensingSchema = type({ 'infos?': InfosSchema, 'items?': ItemsSchema }).configure({
  ref: 'netlicensing',
})

export type Netlicensing = typeof NetlicensingSchema.infer

export const BasicAuthSecurityScheme = {
  description:
    'HTTP Basic Authentication. Use either `username:password` or `apiKey:token` to authenticate.',
  scheme: 'basic',
  type: 'http',
}

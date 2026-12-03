import { Type, type Static } from 'typebox'

export const LicenseSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'false', the License is disabled. License can be re-enabled, but as long as it is disabled, the License is excluded from the validation process.",
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation.',
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
      }),
    ),
    price: Type.Optional(
      Type.Number({
        description:
          "'price' for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation.",
      }),
    ),
  },
  { ref: 'License' },
)

export type License = Static<typeof LicenseSchema>

export const LicenseTemplateSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
      }),
    ),
    automatic: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported.',
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
      }),
    ),
    hiddenLicenses: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
      }),
    ),
    licenseType: Type.Optional(
      Type.Union([Type.Literal('FEATURE'), Type.Literal('TIMEVOLUME')], {
        description: 'Type of Licenses created from this License Template',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name for the Licensed item.' })),
    number: Type.Optional(
      Type.String({
        description:
          'Unique number (across all Product of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
      }),
    ),
    price: Type.Optional(
      Type.Number({
        description:
          "'price' for the License. If >0, it must always be accompanied by the currency specification.",
      }),
    ),
  },
  { ref: 'LicenseTemplate' },
)

export type LicenseTemplate = Static<typeof LicenseTemplateSchema>

export const LicenseeSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled.",
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee.',
      }),
    ),
  },
  { ref: 'Licensee' },
)

export type Licensee = Static<typeof LicenseeSchema>

export const PaymentMethodSchema = Type.Object(
  { active: Type.Optional(Type.Boolean()), number: Type.Optional(Type.String()) },
  { ref: 'PaymentMethod' },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const ProductSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses",
      }),
    ),
    licenseeAutoCreate: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Product name. Together with the version identifies the Product for the end customer',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Product version. Convenience parameter, additional to the Product name.',
      }),
    ),
  },
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const ProductModuleSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
      }),
    ),
    licensingInfo: Type.Optional(
      Type.String({
        description:
          'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Product Module name that is visible to the end customers in NetLicensing Shop.',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'Unique number (across all Product of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      }),
    ),
  },
  { ref: 'ProductModule' },
)

export type ProductModule = Static<typeof ProductModuleSchema>

export const TokenSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    expirationTime: Type.Optional(Type.String({ format: 'date-time' })),
    licenseNumber: Type.Optional(Type.String()),
    number: Type.Optional(Type.String()),
    shopURL: Type.Optional(Type.String()),
    tokenType: Type.Optional(Type.String()),
    vendorNumber: Type.Optional(Type.String()),
  },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const TransactionSchema = Type.Object(
  {
    active: Type.Optional(Type.String({ description: 'Always true for the Transactions' })),
    number: Type.Optional(
      Type.String({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Transaction. This number is always generated by NetLicensing.',
      }),
    ),
    source: Type.Optional(Type.Literal('SHOP')),
    status: Type.Optional(
      Type.Union([Type.Literal('CANCELLED'), Type.Literal('CLOSED'), Type.Literal('PENDING')]),
    ),
  },
  { ref: 'Transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const DiscountSchema = Type.Object(
  {
    amountPercent: Type.Optional(Type.String()),
    currency: Type.Optional(Type.String()),
    totalPrice: Type.Optional(Type.Number()),
  },
  { ref: 'discount' },
)

export type Discount = Static<typeof DiscountSchema>

export const InfosSchema = Type.Object({}, { ref: 'infos' })

export type Infos = Static<typeof InfosSchema>

export const ItemsSchema = Type.Object({}, { ref: 'items' })

export type Items = Static<typeof ItemsSchema>

export const LicensingModelSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'licensingModel' },
)

export type LicensingModel = Static<typeof LicensingModelSchema>

export const NetlicensingSchema = Type.Object(
  { infos: Type.Optional(InfosSchema), items: Type.Optional(ItemsSchema) },
  { ref: 'netlicensing' },
)

export type Netlicensing = Static<typeof NetlicensingSchema>

export const BasicAuthSecurityScheme = {
  description:
    'HTTP Basic Authentication. Use either `username:password` or `apiKey:token` to authenticate.',
  scheme: 'basic',
  type: 'http',
}

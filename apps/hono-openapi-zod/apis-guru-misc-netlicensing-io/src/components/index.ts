import * as z from 'zod'

export const LicenseSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          "If set to 'false', the License is disabled. License can be re-enabled, but as long as it is disabled, the License is excluded from the validation process.",
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation.',
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description:
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
      })
      .exactOptional(),
    price: z
      .number()
      .meta({
        description:
          "'price' for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'License' })

export type License = z.infer<typeof LicenseSchema>

export const LicenseTemplateSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
      })
      .exactOptional(),
    automatic: z
      .boolean()
      .meta({
        description:
          "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported.',
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description:
          "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
      })
      .exactOptional(),
    hiddenLicenses: z
      .boolean()
      .meta({
        description:
          "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
      })
      .exactOptional(),
    licenseType: z
      .enum(['FEATURE', 'TIMEVOLUME'])
      .meta({ description: 'Type of Licenses created from this License Template' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name for the Licensed item.' }).exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Product of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
      })
      .exactOptional(),
    price: z
      .number()
      .meta({
        description:
          "'price' for the License. If >0, it must always be accompanied by the currency specification.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'LicenseTemplate' })

export type LicenseTemplate = z.infer<typeof LicenseTemplateSchema>

export const LicenseeSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled.",
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Licensee' })

export type Licensee = z.infer<typeof LicenseeSchema>

export const PaymentMethodSchema = z
  .object({ active: z.boolean().exactOptional(), number: z.string().exactOptional() })
  .meta({ ref: 'PaymentMethod' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const ProductSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses",
      })
      .exactOptional(),
    licenseeAutoCreate: z
      .boolean()
      .meta({
        description:
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Product name. Together with the version identifies the Product for the end customer',
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description: 'Product version. Convenience parameter, additional to the Product name.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const ProductModuleSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
      })
      .exactOptional(),
    licensingInfo: z
      .string()
      .meta({
        description:
          'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Product Module name that is visible to the end customers in NetLicensing Shop.',
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Product of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProductModule' })

export type ProductModule = z.infer<typeof ProductModuleSchema>

export const TokenSchema = z
  .object({
    active: z.boolean().exactOptional(),
    expirationTime: z.iso.datetime({ offset: true }).exactOptional(),
    licenseNumber: z.string().exactOptional(),
    number: z.string().exactOptional(),
    shopURL: z.string().exactOptional(),
    tokenType: z.string().exactOptional(),
    vendorNumber: z.string().exactOptional(),
  })
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const TransactionSchema = z
  .object({
    active: z.string().meta({ description: 'Always true for the Transactions' }).exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Transaction. This number is always generated by NetLicensing.',
      })
      .exactOptional(),
    source: z.literal('SHOP').exactOptional(),
    status: z.enum(['CANCELLED', 'CLOSED', 'PENDING']).exactOptional(),
  })
  .meta({ ref: 'Transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const DiscountSchema = z
  .object({
    amountPercent: z.string().exactOptional(),
    currency: z.string().exactOptional(),
    totalPrice: z.number().exactOptional(),
  })
  .meta({ ref: 'discount' })

export type Discount = z.infer<typeof DiscountSchema>

export const InfosSchema = z.object({}).meta({ ref: 'infos' })

export type Infos = z.infer<typeof InfosSchema>

export const ItemsSchema = z.object({}).meta({ ref: 'items' })

export type Items = z.infer<typeof ItemsSchema>

export const LicensingModelSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ ref: 'licensingModel' })

export type LicensingModel = z.infer<typeof LicensingModelSchema>

export const NetlicensingSchema = z
  .object({ infos: InfosSchema.exactOptional(), items: ItemsSchema.exactOptional() })
  .meta({ ref: 'netlicensing' })

export type Netlicensing = z.infer<typeof NetlicensingSchema>

export const BasicAuthSecurityScheme = {
  description:
    'HTTP Basic Authentication. Use either `username:password` or `apiKey:token` to authenticate.',
  scheme: 'basic',
  type: 'http',
}

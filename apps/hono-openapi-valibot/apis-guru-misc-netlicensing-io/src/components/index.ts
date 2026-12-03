import * as v from 'valibot'

export const LicenseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'License' }),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const LicenseTemplateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LicenseTemplate' }),
)

export type LicenseTemplate = v.InferOutput<typeof LicenseTemplateSchema>

export const LicenseeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Licensee' }),
)

export type Licensee = v.InferOutput<typeof LicenseeSchema>

export const PaymentMethodSchema = v.pipe(
  v.partial(v.object({ active: v.boolean(), number: v.string() })),
  v.metadata({ ref: 'PaymentMethod' }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const ProductSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductModuleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ProductModule' }),
)

export type ProductModule = v.InferOutput<typeof ProductModuleSchema>

export const TokenSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const TransactionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const DiscountSchema = v.pipe(
  v.partial(v.object({ amountPercent: v.string(), currency: v.string(), totalPrice: v.number() })),
  v.metadata({ ref: 'discount' }),
)

export type Discount = v.InferOutput<typeof DiscountSchema>

export const InfosSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'infos' }))

export type Infos = v.InferOutput<typeof InfosSchema>

export const ItemsSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'items' }))

export type Items = v.InferOutput<typeof ItemsSchema>

export const LicensingModelSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.metadata({ ref: 'licensingModel' }),
)

export type LicensingModel = v.InferOutput<typeof LicensingModelSchema>

export const NetlicensingSchema = v.pipe(
  v.partial(v.object({ infos: InfosSchema, items: ItemsSchema })),
  v.metadata({ ref: 'netlicensing' }),
)

export type Netlicensing = v.InferOutput<typeof NetlicensingSchema>

export const BasicAuthSecurityScheme = {
  description:
    'HTTP Basic Authentication. Use either `username:password` or `apiKey:token` to authenticate.',
  scheme: 'basic',
  type: 'http',
}

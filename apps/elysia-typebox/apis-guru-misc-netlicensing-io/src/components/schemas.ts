import { t } from 'elysia'

export const LicenseSchema = t.Object({
  active: t.Optional(
    t.Boolean({
      description:
        "If set to 'false', the License is disabled. License can be re-enabled, but as long as it is disabled, the License is excluded from the validation process.",
    }),
  ),
  currency: t.Optional(
    t.String({
      description:
        'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation.',
    }),
  ),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly.",
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
    }),
  ),
  number: t.Optional(
    t.String({
      description:
        'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
    }),
  ),
  price: t.Optional(
    t.Number({
      format: 'double',
      description:
        "'price' for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation.",
    }),
  ),
})

export const LicenseTemplateSchema = t.Object({
  active: t.Optional(
    t.Boolean({
      description:
        "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
    }),
  ),
  automatic: t.Optional(
    t.Boolean({
      description:
        "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
    }),
  ),
  currency: t.Optional(
    t.String({
      description:
        'Specifies currency for the License price. Check data types to discover which currencies are supported.',
    }),
  ),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
    }),
  ),
  hiddenLicenses: t.Optional(
    t.Boolean({
      description:
        "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
    }),
  ),
  licenseType: t.Optional(
    t.UnionEnum(['FEATURE', 'TIMEVOLUME'], {
      description: 'Type of Licenses created from this License Template',
      default: undefined,
    }),
  ),
  name: t.Optional(t.String({ description: 'Name for the Licensed item.' })),
  number: t.Optional(
    t.String({
      description:
        'Unique number (across all Product of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
    }),
  ),
  price: t.Optional(
    t.Number({
      format: 'double',
      description:
        "'price' for the License. If >0, it must always be accompanied by the currency specification.",
    }),
  ),
})

export const LicenseeSchema = t.Object({
  active: t.Optional(
    t.Boolean({
      description:
        "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled.",
    }),
  ),
  number: t.Optional(
    t.String({
      description:
        'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee.',
    }),
  ),
})

export const PaymentMethodSchema = t.Object({
  active: t.Optional(t.Boolean()),
  number: t.Optional(t.String()),
})

export const ProductSchema = t.Object({
  active: t.Optional(
    t.Boolean({
      description:
        "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses",
    }),
  ),
  licenseeAutoCreate: t.Optional(
    t.Boolean({
      description:
        "If set to 'true', non-existing Licensees will be created at first validation attempt.",
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Product name. Together with the version identifies the Product for the end customer',
    }),
  ),
  number: t.Optional(
    t.String({
      description:
        'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
    }),
  ),
  version: t.Optional(
    t.String({
      description: 'Product version. Convenience parameter, additional to the Product name.',
    }),
  ),
})

export const ProductModuleSchema = t.Object({
  active: t.Optional(
    t.Boolean({
      description:
        "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
    }),
  ),
  licensingInfo: t.Optional(
    t.String({
      description:
        'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
    }),
  ),
  name: t.Optional(
    t.String({
      description: 'Product Module name that is visible to the end customers in NetLicensing Shop.',
    }),
  ),
  number: t.Optional(
    t.String({
      description:
        'Unique number (across all Product of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
    }),
  ),
})

export const TokenSchema = t.Object({
  active: t.Optional(t.Boolean()),
  expirationTime: t.Optional(t.Date()),
  licenseNumber: t.Optional(t.String()),
  number: t.Optional(t.String()),
  shopURL: t.Optional(t.String()),
  tokenType: t.Optional(t.String()),
  vendorNumber: t.Optional(t.String()),
})

export const TransactionSchema = t.Object({
  active: t.Optional(t.String({ description: 'Always true for the Transactions' })),
  number: t.Optional(
    t.String({
      description:
        'Unique number (across all Products of a Vendor) that identifies the Transaction. This number is always generated by NetLicensing.',
    }),
  ),
  source: t.Optional(t.Literal('SHOP')),
  status: t.Optional(t.UnionEnum(['CANCELLED', 'CLOSED', 'PENDING'], { default: undefined })),
})

export const DiscountSchema = t.Object({
  amountPercent: t.Optional(t.String()),
  currency: t.Optional(t.String()),
  totalPrice: t.Optional(t.Number({ format: 'double' })),
})

export const InfosSchema = t.Object({})

export const ItemsSchema = t.Object({})

export const LicensingModelSchema = t.Object({ name: t.Optional(t.String()) })

export const NetlicensingSchema = t.Object({
  infos: t.Optional(InfosSchema),
  items: t.Optional(ItemsSchema),
})

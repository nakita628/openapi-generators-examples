import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LicenseSchema = z.object({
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

export type License = z.infer<typeof LicenseSchema>

export const LicenseTemplateSchema = z.object({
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

export type LicenseTemplate = z.infer<typeof LicenseTemplateSchema>

export const LicenseeSchema = z.object({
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

export type Licensee = z.infer<typeof LicenseeSchema>

export const PaymentMethodSchema = z.object({
  active: z.boolean().exactOptional(),
  number: z.string().exactOptional(),
})

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const ProductSchema = z.object({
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

export type Product = z.infer<typeof ProductSchema>

export const ProductModuleSchema = z.object({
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
      description: 'Product Module name that is visible to the end customers in NetLicensing Shop.',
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

export type ProductModule = z.infer<typeof ProductModuleSchema>

export const TokenSchema = z.object({
  active: z.boolean().exactOptional(),
  expirationTime: z.iso.datetime({ offset: true }).exactOptional(),
  licenseNumber: z.string().exactOptional(),
  number: z.string().exactOptional(),
  shopURL: z.string().exactOptional(),
  tokenType: z.string().exactOptional(),
  vendorNumber: z.string().exactOptional(),
})

export type Token = z.infer<typeof TokenSchema>

export const TransactionSchema = z.object({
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

export type Transaction = z.infer<typeof TransactionSchema>

export const DiscountSchema = z.object({
  amountPercent: z.string().exactOptional(),
  currency: z.string().exactOptional(),
  totalPrice: z.number().exactOptional(),
})

export type Discount = z.infer<typeof DiscountSchema>

export const InfosSchema = z.object({})

export type Infos = z.infer<typeof InfosSchema>

export const ItemsSchema = z.object({})

export type Items = z.infer<typeof ItemsSchema>

export const LicensingModelSchema = z.object({ name: z.string().exactOptional() })

export type LicensingModel = z.infer<typeof LicensingModelSchema>

export const NetlicensingSchema = z.object({
  infos: InfosSchema.exactOptional(),
  items: ItemsSchema.exactOptional(),
})

export type Netlicensing = z.infer<typeof NetlicensingSchema>

export const BasicAuthSecurityScheme = {
  description:
    'HTTP Basic Authentication. Use either `username:password` or `apiKey:token` to authenticate.',
  scheme: 'basic',
  type: 'http',
}

export const getLicenseHandler = defineHandler({ response: z.array(NetlicensingSchema) })

export const postLicenseHandler = defineHandler({
  form: z.object({
    active: z.stringbool(),
    currency: z
      .string()
      .meta({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
      })
      .exactOptional(),
    hidden: z
      .stringbool()
      .meta({
        description:
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
      })
      .exactOptional(),
    licenseTemplateNumber: z.string(),
    licenseeNumber: z.string(),
    name: z
      .string()
      .meta({
        description:
          'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
      })
      .exactOptional(),
    number: z.string().exactOptional(),
    parentfeature: z
      .string()
      .meta({ description: "Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model" })
      .exactOptional(),
    price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Price for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
      })
      .exactOptional(),
    quantity: z
      .string()
      .meta({ description: "Mandatory for 'Pay-per-Use' License Model." })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
      .exactOptional(),
    timeVolume: z
      .string()
      .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
      .exactOptional(),
    timeVolumePeriod: z
      .string()
      .meta({ description: "For 'TIMEVOLUME' License Type." })
      .exactOptional(),
    usedQuantity: z
      .string()
      .meta({ description: "Mandatory for 'Pay-per-Use' License Model." })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const getLicenseLicenseNumberHandler = defineHandler({
  param: z.object({ licenseNumber: z.string() }),
  response: NetlicensingSchema,
})

export const postLicenseLicenseNumberHandler = defineHandler({
  param: z.object({ licenseNumber: z.string() }),
  form: z.object({
    active: z.stringbool().exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
      })
      .exactOptional(),
    hidden: z
      .stringbool()
      .meta({
        description:
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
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
    parentfeature: z.string().exactOptional(),
    price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Price for the License. If > 0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
      })
      .exactOptional(),
    quantity: z
      .string()
      .meta({ description: "Mandatory for 'Pay-per-Use' License Model." })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ description: "For 'TIMEVOLUME' License type" })
      .exactOptional(),
    timeVolume: z
      .string()
      .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
      .exactOptional(),
    timeVolumePeriod: z
      .string()
      .meta({ description: "For 'TIMEVOLUME' License Type." })
      .exactOptional(),
    usedQuantity: z
      .string()
      .meta({ description: "Mandatory for 'Pay-per-Use' License Model." })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const deleteLicenseLicenseNumberHandler = defineHandler({
  param: z.object({ licenseNumber: z.string() }),
  response: NetlicensingSchema,
})

export const getLicenseeHandler = defineHandler({ response: z.array(NetlicensingSchema) })

export const postLicenseeHandler = defineHandler({
  form: z.object({
    active: z
      .stringbool()
      .meta({
        description:
          "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
      }),
    markedForTransfer: z
      .stringbool()
      .meta({ description: 'Mark Licensee for transfer.' })
      .exactOptional(),
    name: z.string().exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
      })
      .exactOptional(),
    productNumber: z
      .string()
      .meta({ description: "'productNumber' to assign new Licensee object" }),
  }),
  response: NetlicensingSchema,
})

export const getLicenseeLicenseeNumberHandler = defineHandler({
  param: z.object({ licenseeNumber: z.string() }),
  response: NetlicensingSchema,
})

export const postLicenseeLicenseeNumberHandler = defineHandler({
  param: z.object({ licenseeNumber: z.string() }),
  form: z.object({
    active: z
      .stringbool()
      .meta({
        description:
          "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
      })
      .exactOptional(),
    markedForTransfer: z
      .stringbool()
      .meta({ description: 'Mark Licensee for transfer.' })
      .exactOptional(),
    name: z.string().exactOptional(),
    number: z.string().meta({ description: 'New Licensee number (update).' }).exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const deleteLicenseeLicenseeNumberHandler = defineHandler({
  param: z.object({ licenseeNumber: z.string() }),
  query: z.object({ forceCascade: z.stringbool().exactOptional() }),
  response: NetlicensingSchema,
})

export const postLicenseeLicenseeNumberTransferHandler = defineHandler({
  param: z.object({ licenseeNumber: z.string() }),
  form: z.object({
    sourceLicenseeNumber: z
      .string()
      .meta({ description: 'Licensee number which Licenses to be transferred' }),
  }),
  response: NetlicensingSchema,
})

export const postLicenseeLicenseeNumberValidateHandler = defineHandler({
  param: z.object({ licenseeNumber: z.string() }),
  form: z.object({
    action: z
      .enum(['checkOut', 'checkIn'])
      .meta({
        description:
          "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
      })
      .exactOptional(),
    licenseeName: z
      .string()
      .meta({
        description:
          'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
      })
      .exactOptional(),
    nodeSecret: z
      .string()
      .meta({ description: "'Node-Locked' licensing model: specifies unique secret" })
      .exactOptional(),
    productModuleNumber: z
      .string()
      .meta({ description: "'Node-Locked' licensing model: product module number" })
      .exactOptional(),
    productNumber: z
      .string()
      .meta({
        description:
          "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
      })
      .exactOptional(),
    sessionId: z
      .string()
      .meta({ description: "'Floating' licensing model: specifies unique session identifier" })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const getLicensetemplateHandler = defineHandler({ response: z.array(NetlicensingSchema) })

export const postLicensetemplateHandler = defineHandler({
  form: z.object({
    active: z
      .stringbool()
      .meta({
        description:
          "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
      }),
    automatic: z
      .stringbool()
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
      .stringbool()
      .meta({
        description:
          "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
      })
      .exactOptional(),
    hideLicenses: z
      .stringbool()
      .meta({
        description:
          "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
      })
      .exactOptional(),
    licenseType: z
      .string()
      .meta({
        description:
          'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
      }),
    maxSessions: z
      .string()
      .meta({ description: "Mandatory for 'FLOATING' License Type." })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'License Template name to create License Template object' }),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Products of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
      })
      .exactOptional(),
    price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Price for the License. If >0, it must always be accompanied by the currency specification.',
      })
      .exactOptional(),
    productModuleNumber: z
      .string()
      .meta({ description: 'Number of Product Module to create License Template object' }),
    quantity: z
      .string()
      .meta({ description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model." })
      .exactOptional(),
    quota: z.string().meta({ description: "Mandatory for 'Quota' License Model." }).exactOptional(),
    timeVolume: z
      .string()
      .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
      .exactOptional(),
    timeVolumePeriod: z
      .string()
      .meta({ description: "For 'TIMEVOLUME' License Type." })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const getLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: z.object({ licenseTemplateNumber: z.string() }),
  response: NetlicensingSchema,
})

export const postLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: z.object({ licenseTemplateNumber: z.string() }),
  form: z.object({
    active: z
      .stringbool()
      .meta({
        description:
          "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
      })
      .exactOptional(),
    automatic: z
      .stringbool()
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
      .stringbool()
      .meta({
        description:
          "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
      })
      .exactOptional(),
    hideLicenses: z
      .stringbool()
      .meta({
        description:
          "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
      })
      .exactOptional(),
    licenseType: z
      .string()
      .meta({
        description:
          'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
      })
      .exactOptional(),
    maxSessions: z
      .string()
      .meta({ description: "Mandatory for 'FLOATING' License Type." })
      .exactOptional(),
    name: z.string().meta({ description: 'Name for the Licensed item' }).exactOptional(),
    number: z
      .string()
      .meta({ description: 'New License Template number (update).' })
      .exactOptional(),
    price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Price for the License. If >0, it must always be accompanied by the currency specification.',
      })
      .exactOptional(),
    quantity: z
      .string()
      .meta({ description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model." })
      .exactOptional(),
    quota: z.string().meta({ description: "Mandatory for 'Quota' License Model." }).exactOptional(),
    timeVolume: z
      .string()
      .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
      .exactOptional(),
    timeVolumePeriod: z
      .string()
      .meta({ description: "For 'TIMEVOLUME' License Type." })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const deleteLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: z.object({ licenseTemplateNumber: z.string() }),
  query: z.object({ forceCascade: z.stringbool().exactOptional() }),
  response: NetlicensingSchema,
})

export const getPaymentmethodHandler = defineHandler({ response: z.array(NetlicensingSchema) })

export const getPaymentmethodPaymentMethodNumberHandler = defineHandler({
  param: z.object({ paymentMethodNumber: z.string() }),
  response: NetlicensingSchema,
})

export const postPaymentmethodPaymentMethodNumberHandler = defineHandler({
  param: z.object({ paymentMethodNumber: z.string() }),
  form: z.object({
    active: z
      .stringbool()
      .meta({ description: "If set to 'false', the Payment Method is disabled." })
      .exactOptional(),
    'paypal.subject': z
      .string()
      .meta({
        description:
          'The e-mail address of the PayPal account for which you are making the API calls.',
      })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const getProductHandler = defineHandler({ response: z.array(NetlicensingSchema) })

export const postProductHandler = defineHandler({
  form: z.object({
    active: z
      .stringbool()
      .meta({
        description:
          "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
      }),
    description: z.string().meta({ description: 'Product description.' }).exactOptional(),
    licenseeAutoCreate: z
      .stringbool()
      .meta({
        description:
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
      })
      .exactOptional(),
    licensingInfo: z.string().meta({ description: 'Licensing information.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Product name. Together with the version identifies the Product for the end customer.',
      }),
    number: z
      .string()
      .meta({
        description:
          'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
      })
      .exactOptional(),
    vatMode: z
      .enum(['GROSS', 'NET'])
      .meta({ description: 'Vat mode for Product. Supported types: GROSS, NET' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description: 'Product version. Convenience parameter, additional to the Product name.',
      }),
  }),
  response: NetlicensingSchema,
})

export const getProductProductNumberHandler = defineHandler({
  param: z.object({ productNumber: z.string() }),
  response: NetlicensingSchema,
})

export const postProductProductNumberHandler = defineHandler({
  param: z.object({ productNumber: z.string() }),
  form: z.object({
    active: z
      .stringbool()
      .meta({
        description:
          "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Product description.' }).exactOptional(),
    licenseeAutoCreate: z
      .stringbool()
      .meta({
        description:
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
      })
      .exactOptional(),
    licensingInfo: z.string().meta({ description: 'Licensing information.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Product name. Together with the version identifies the Product for the end customer.',
      })
      .exactOptional(),
    number: z.string().meta({ description: 'New Product number (update)' }).exactOptional(),
    vatMode: z
      .enum(['GROSS', 'NET'])
      .meta({ description: 'Vat mode for Product. Supported types: GROSS, NET' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description: 'Product version. Convenience parameter, additional to the Product name.',
      })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const deleteProductProductNumberHandler = defineHandler({
  param: z.object({ productNumber: z.string() }),
  query: z.object({ forceCascade: z.stringbool().exactOptional() }),
  response: NetlicensingSchema,
})

export const getProductmoduleHandler = defineHandler({ response: z.array(NetlicensingSchema) })

export const postProductmoduleHandler = defineHandler({
  form: z.object({
    active: z
      .stringbool()
      .meta({
        description:
          "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
      }),
    licenseTemplate: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['TIMEVOLUME', 'FEATURE']).default('TIMEVOLUME')),
      )
      .meta({ description: "License Template. Mandatory for 'Try &amp; Buy' licensing model." })
      .exactOptional(),
    licensingModel: z
      .string()
      .meta({
        description:
          'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      }),
    maxCheckoutValidity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Product Module name that is visible to the end customers in NetLicensing Shop.',
      }),
    nodeSecretMode: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['PREDEFINED', 'CLIENT']).default('PREDEFINED')),
      )
      .meta({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      })
      .exactOptional(),
    productNumber: z
      .string()
      .meta({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      }),
    redThreshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
      })
      .exactOptional(),
    yellowThreshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
      })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const getProductmoduleProductModuleNumberHandler = defineHandler({
  param: z.object({ productModuleNumber: z.string() }),
  response: NetlicensingSchema,
})

export const postProductmoduleProductModuleNumberHandler = defineHandler({
  param: z.object({ productModuleNumber: z.string() }),
  form: z.object({
    active: z
      .stringbool()
      .meta({
        description:
          "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
      })
      .exactOptional(),
    licenseTemplate: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['TIMEVOLUME', 'FEATURE']).default('TIMEVOLUME')),
      )
      .meta({ description: "License Template. Mandatory for 'Try &amp; Buy' licensing model." })
      .exactOptional(),
    licensingModel: z
      .string()
      .meta({
        description:
          'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      })
      .exactOptional(),
    maxCheckoutValidity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Product Module name that is visible to the end customers in NetLicensing Shop.',
      })
      .exactOptional(),
    nodeSecretMode: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['PREDEFINED', 'CLIENT']).default('PREDEFINED')),
      )
      .meta({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." })
      .exactOptional(),
    number: z.string().meta({ description: 'New Product Module number (update).' }).exactOptional(),
    redThreshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
      })
      .exactOptional(),
    yellowThreshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
      })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const deleteProductmoduleProductModuleNumberHandler = defineHandler({
  param: z.object({ productModuleNumber: z.string() }),
  query: z.object({ forceCascade: z.stringbool().exactOptional() }),
  response: NetlicensingSchema,
})

export const getTokenHandler = defineHandler({ response: z.array(NetlicensingSchema) })

export const postTokenHandler = defineHandler({
  form: z.object({
    action: z
      .literal('licenseeLogin')
      .meta({ description: 'For <i>type=ACTION</i> only; defines token action to be perfromed' })
      .exactOptional(),
    apiKeyRole: z
      .enum([
        'ROLE_APIKEY_LICENSEE',
        'ROLE_APIKEY_ANALYTICS',
        'ROLE_APIKEY_OPERATION',
        'ROLE_APIKEY_MAINTENANCE',
        'ROLE_APIKEY_ADMIN',
      ])
      .meta({
        description:
          'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
      })
      .exactOptional(),
    cancelURL: z
      .string()
      .meta({
        description:
          'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
      })
      .exactOptional(),
    cancelURLTitle: z
      .string()
      .meta({
        description: 'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
      })
      .exactOptional(),
    licenseTemplateNumber: z
      .string()
      .meta({
        description:
          'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
      })
      .exactOptional(),
    licenseeNumber: z
      .string()
      .meta({
        description:
          'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
      })
      .exactOptional(),
    predefinedShoppingItem: z
      .string()
      .meta({
        description:
          'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
      })
      .exactOptional(),
    privateKey: z
      .string()
      .meta({
        description:
          'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
      })
      .exactOptional(),
    productNumber: z
      .string()
      .meta({
        description:
          'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
      })
      .exactOptional(),
    successURL: z
      .string()
      .meta({
        description:
          'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
      })
      .exactOptional(),
    successURLTitle: z
      .string()
      .meta({
        description:
          'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
      })
      .exactOptional(),
    tokenType: z
      .enum(['DEFAULT', 'SHOP', 'APIKEY'])
      .meta({ description: 'Token type to be generated' }),
    type: z
      .literal('ACTION')
      .meta({ description: 'For <i>tokenType=DEFAULT</i> only; action type to be set' })
      .exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const getTokenTokenNumberHandler = defineHandler({
  param: z.object({ tokenNumber: z.string() }),
  response: NetlicensingSchema,
})

export const deleteTokenTokenNumberHandler = defineHandler({
  param: z.object({ tokenNumber: z.string() }),
  response: NetlicensingSchema,
})

export const getTransactionHandler = defineHandler({ response: z.array(NetlicensingSchema) })

export const postTransactionHandler = defineHandler({
  form: z.object({
    active: z.stringbool().meta({ description: "Always 'true' for Transactions" }),
    dateClosed: z.iso.datetime({ offset: true }).exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    licenseeNumber: z.string().exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Transaction',
      })
      .exactOptional(),
    paymentMethod: z.string().exactOptional(),
    source: z.literal('SHOP').meta({ description: 'AUTO Transaction for internal use only' }),
    status: z.enum(['CANCELLED', 'CLOSED', 'PENDING']),
  }),
  response: NetlicensingSchema,
})

export const getTransactionTransactionNumberHandler = defineHandler({
  param: z.object({ transactionNumber: z.string() }),
  response: NetlicensingSchema,
})

export const postTransactionTransactionNumberHandler = defineHandler({
  param: z.object({ transactionNumber: z.string() }),
  form: z.object({
    active: z.stringbool().meta({ description: "Always 'true' for Transactions" }).exactOptional(),
    dateClosed: z.iso.datetime({ offset: true }).exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Transaction',
      })
      .exactOptional(),
    paymentMethod: z.string().exactOptional(),
    source: z
      .literal('SHOP')
      .meta({ description: 'AUTO Transaction for internal use only' })
      .exactOptional(),
    status: z.enum(['CANCELLED', 'CLOSED', 'PENDING']).exactOptional(),
  }),
  response: NetlicensingSchema,
})

export const getUtilityLicenseTypesHandler = defineHandler({ response: NetlicensingSchema })

export const getUtilityLicensingModelsHandler = defineHandler({ response: NetlicensingSchema })

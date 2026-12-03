import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
})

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
})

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
})

export type Licensee = Schema.Schema.Type<typeof LicenseeSchema>

export const PaymentMethodSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.String),
})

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
})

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
})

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
})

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
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const DiscountSchema = Schema.Struct({
  amountPercent: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(Schema.String),
  totalPrice: Schema.optionalKey(Schema.Number),
})

export type Discount = Schema.Schema.Type<typeof DiscountSchema>

export const InfosSchema = Schema.Struct({})

export type Infos = Schema.Schema.Type<typeof InfosSchema>

export const ItemsSchema = Schema.Struct({})

export type Items = Schema.Schema.Type<typeof ItemsSchema>

export const LicensingModelSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) })

export type LicensingModel = Schema.Schema.Type<typeof LicensingModelSchema>

export const NetlicensingSchema = Schema.Struct({
  infos: Schema.optionalKey(InfosSchema),
  items: Schema.optionalKey(ItemsSchema),
})

export type Netlicensing = Schema.Schema.Type<typeof NetlicensingSchema>

export const BasicAuthSecurityScheme = {
  description:
    'HTTP Basic Authentication. Use either `username:password` or `apiKey:token` to authenticate.',
  scheme: 'basic',
  type: 'http',
}

export const getLicenseHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)),
})

export const postLicenseHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
        }),
      ),
      hidden: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
          }),
      ),
      licenseTemplateNumber: Schema.String,
      licenseeNumber: Schema.String,
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
        }),
      ),
      number: Schema.optionalKey(Schema.String),
      parentfeature: Schema.optionalKey(
        Schema.String.annotate({
          description: "Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model",
        }),
      ),
      price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'Price for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
          }),
      ),
      quantity: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'Pay-per-Use' License Model." }),
      ),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
      ),
      timeVolume: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
      ),
      timeVolumePeriod: Schema.optionalKey(
        Schema.String.annotate({ description: "For 'TIMEVOLUME' License Type." }),
      ),
      usedQuantity: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'Pay-per-Use' License Model." }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getLicenseLicenseNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const postLicenseLicenseNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseNumber: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
        }),
      ),
      hidden: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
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
      parentfeature: Schema.optionalKey(Schema.String),
      price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'Price for the License. If > 0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
          }),
      ),
      quantity: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'Pay-per-Use' License Model." }),
      ),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "For 'TIMEVOLUME' License type" }),
      ),
      timeVolume: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
      ),
      timeVolumePeriod: Schema.optionalKey(
        Schema.String.annotate({ description: "For 'TIMEVOLUME' License Type." }),
      ),
      usedQuantity: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'Pay-per-Use' License Model." }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const deleteLicenseLicenseNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getLicenseeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)),
})

export const postLicenseeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({
          description:
            "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
        }),
      markedForTransfer: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Mark Licensee for transfer.' }),
      ),
      name: Schema.optionalKey(Schema.String),
      number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
        }),
      ),
      productNumber: Schema.String.annotate({
        description: "'productNumber' to assign new Licensee object",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getLicenseeLicenseeNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const postLicenseeLicenseeNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          }),
      ),
      markedForTransfer: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Mark Licensee for transfer.' }),
      ),
      name: Schema.optionalKey(Schema.String),
      number: Schema.optionalKey(
        Schema.String.annotate({ description: 'New Licensee number (update).' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const deleteLicenseeLicenseeNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceCascade: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const postLicenseeLicenseeNumberTransferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceLicenseeNumber: Schema.String.annotate({
        description: 'Licensee number which Licenses to be transferred',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const postLicenseeLicenseeNumberValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.Literals(['checkOut', 'checkIn']).annotate({
          description:
            "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
        }),
      ),
      licenseeName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
        }),
      ),
      nodeSecret: Schema.optionalKey(
        Schema.String.annotate({
          description: "'Node-Locked' licensing model: specifies unique secret",
        }),
      ),
      productModuleNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: "'Node-Locked' licensing model: product module number",
        }),
      ),
      productNumber: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
        }),
      ),
      sessionId: Schema.optionalKey(
        Schema.String.annotate({
          description: "'Floating' licensing model: specifies unique session identifier",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getLicensetemplateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)),
})

export const postLicensetemplateHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({
          description:
            "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
        }),
      automatic: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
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
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
          }),
      ),
      hideLicenses: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
          }),
      ),
      licenseType: Schema.String.annotate({
        description:
          'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
      }),
      maxSessions: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'FLOATING' License Type." }),
      ),
      name: Schema.String.annotate({
        description: 'License Template name to create License Template object',
      }),
      number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique number (across all Products of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
        }),
      ),
      price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'Price for the License. If >0, it must always be accompanied by the currency specification.',
          }),
      ),
      productModuleNumber: Schema.String.annotate({
        description: 'Number of Product Module to create License Template object',
      }),
      quantity: Schema.optionalKey(
        Schema.String.annotate({
          description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model.",
        }),
      ),
      quota: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'Quota' License Model." }),
      ),
      timeVolume: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
      ),
      timeVolumePeriod: Schema.optionalKey(
        Schema.String.annotate({ description: "For 'TIMEVOLUME' License Type." }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseTemplateNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const postLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseTemplateNumber: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
          }),
      ),
      automatic: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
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
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
          }),
      ),
      hideLicenses: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
          }),
      ),
      licenseType: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
        }),
      ),
      maxSessions: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'FLOATING' License Type." }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name for the Licensed item' }),
      ),
      number: Schema.optionalKey(
        Schema.String.annotate({ description: 'New License Template number (update).' }),
      ),
      price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'Price for the License. If >0, it must always be accompanied by the currency specification.',
          }),
      ),
      quantity: Schema.optionalKey(
        Schema.String.annotate({
          description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model.",
        }),
      ),
      quota: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'Quota' License Model." }),
      ),
      timeVolume: Schema.optionalKey(
        Schema.String.annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
      ),
      timeVolumePeriod: Schema.optionalKey(
        Schema.String.annotate({ description: "For 'TIMEVOLUME' License Type." }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const deleteLicensetemplateLicenseTemplateNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ licenseTemplateNumber: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceCascade: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getPaymentmethodHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)),
})

export const getPaymentmethodPaymentMethodNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const postPaymentmethodPaymentMethodNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodNumber: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: "If set to 'false', the Payment Method is disabled." }),
      ),
      'paypal.subject': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The e-mail address of the PayPal account for which you are making the API calls.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getProductHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)),
})

export const postProductHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({
          description:
            "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
        }),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product description.' }),
      ),
      licenseeAutoCreate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          }),
      ),
      licensingInfo: Schema.optionalKey(
        Schema.String.annotate({ description: 'Licensing information.' }),
      ),
      name: Schema.String.annotate({
        description:
          'Product name. Together with the version identifies the Product for the end customer.',
      }),
      number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
        }),
      ),
      vatMode: Schema.optionalKey(
        Schema.Literals(['GROSS', 'NET']).annotate({
          description: 'Vat mode for Product. Supported types: GROSS, NET',
        }),
      ),
      version: Schema.String.annotate({
        description: 'Product version. Convenience parameter, additional to the Product name.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getProductProductNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const postProductProductNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product description.' }),
      ),
      licenseeAutoCreate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          }),
      ),
      licensingInfo: Schema.optionalKey(
        Schema.String.annotate({ description: 'Licensing information.' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Product name. Together with the version identifies the Product for the end customer.',
        }),
      ),
      number: Schema.optionalKey(
        Schema.String.annotate({ description: 'New Product number (update)' }),
      ),
      vatMode: Schema.optionalKey(
        Schema.Literals(['GROSS', 'NET']).annotate({
          description: 'Vat mode for Product. Supported types: GROSS, NET',
        }),
      ),
      version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product version. Convenience parameter, additional to the Product name.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const deleteProductProductNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceCascade: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getProductmoduleHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)),
})

export const postProductmoduleHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({
          description:
            "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
        }),
      licenseTemplate: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['TIMEVOLUME', 'FEATURE']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('TIMEVOLUME')),
            ),
          ),
        ),
      ).annotate({
        description: "License Template. Mandatory for 'Try &amp; Buy' licensing model.",
      }),
      licensingModel: Schema.String.annotate({
        description:
          'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      }),
      maxCheckoutValidity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
          }),
      ),
      name: Schema.String.annotate({
        description:
          'Product Module name that is visible to the end customers in NetLicensing Shop.',
      }),
      nodeSecretMode: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['PREDEFINED', 'CLIENT']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('PREDEFINED')),
            ),
          ),
        ),
      ).annotate({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." }),
      number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
        }),
      ),
      productNumber: Schema.String.annotate({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      }),
      redThreshold: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
          }),
      ),
      yellowThreshold: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getProductmoduleProductModuleNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ productModuleNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const postProductmoduleProductModuleNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ productModuleNumber: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
          }),
      ),
      licenseTemplate: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['TIMEVOLUME', 'FEATURE']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('TIMEVOLUME')),
            ),
          ),
        ),
      ).annotate({
        description: "License Template. Mandatory for 'Try &amp; Buy' licensing model.",
      }),
      licensingModel: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
        }),
      ),
      maxCheckoutValidity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
          }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Product Module name that is visible to the end customers in NetLicensing Shop.',
        }),
      ),
      nodeSecretMode: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['PREDEFINED', 'CLIENT']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('PREDEFINED')),
            ),
          ),
        ),
      ).annotate({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." }),
      number: Schema.optionalKey(
        Schema.String.annotate({ description: 'New Product Module number (update).' }),
      ),
      redThreshold: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
          }),
      ),
      yellowThreshold: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const deleteProductmoduleProductModuleNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ productModuleNumber: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceCascade: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getTokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)),
})

export const postTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.Literal('licenseeLogin').annotate({
          description: 'For <i>type=ACTION</i> only; defines token action to be perfromed',
        }),
      ),
      apiKeyRole: Schema.optionalKey(
        Schema.Literals([
          'ROLE_APIKEY_LICENSEE',
          'ROLE_APIKEY_ANALYTICS',
          'ROLE_APIKEY_OPERATION',
          'ROLE_APIKEY_MAINTENANCE',
          'ROLE_APIKEY_ADMIN',
        ]).annotate({
          description:
            'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
        }),
      ),
      cancelURL: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
        }),
      ),
      cancelURLTitle: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
        }),
      ),
      licenseTemplateNumber: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
        }),
      ),
      licenseeNumber: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
        }),
      ),
      predefinedShoppingItem: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
        }),
      ),
      privateKey: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
        }),
      ),
      productNumber: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
        }),
      ),
      successURL: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
        }),
      ),
      successURLTitle: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
        }),
      ),
      tokenType: Schema.Literals(['DEFAULT', 'SHOP', 'APIKEY']).annotate({
        description: 'Token type to be generated',
      }),
      type: Schema.optionalKey(
        Schema.Literal('ACTION').annotate({
          description: 'For <i>tokenType=DEFAULT</i> only; action type to be set',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getTokenTokenNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const deleteTokenTokenNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getTransactionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)),
})

export const postTransactionHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({ description: "Always 'true' for Transactions" }),
      dateClosed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dateCreated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      licenseeNumber: Schema.optionalKey(Schema.String),
      number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique number (across all Products of a Vendor) that identifies the Transaction',
        }),
      ),
      paymentMethod: Schema.optionalKey(Schema.String),
      source: Schema.Literal('SHOP').annotate({
        description: 'AUTO Transaction for internal use only',
      }),
      status: Schema.Literals(['CANCELLED', 'CLOSED', 'PENDING']),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getTransactionTransactionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionNumber: Schema.String })),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const postTransactionTransactionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionNumber: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: "Always 'true' for Transactions" }),
      ),
      dateClosed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dateCreated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique number (across all Products of a Vendor) that identifies the Transaction',
        }),
      ),
      paymentMethod: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(
        Schema.Literal('SHOP').annotate({ description: 'AUTO Transaction for internal use only' }),
      ),
      status: Schema.optionalKey(Schema.Literals(['CANCELLED', 'CLOSED', 'PENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getUtilityLicenseTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

export const getUtilityLicensingModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NetlicensingSchema),
})

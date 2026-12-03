import { t, type UnwrapSchema } from 'elysia'
import { NetlicensingSchema } from '../../components/schemas'

export const ProductmoduleModel = {
  listProductModulesResponse200: t.Array(NetlicensingSchema),
  createProductModuleBody: t.Object({
    active: t.BooleanString({
      description:
        "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
    }),
    licenseTemplate: t.Optional(
      t.ArrayQuery(t.UnionEnum(['TIMEVOLUME', 'FEATURE'], { default: 'TIMEVOLUME' }), {
        description: "License Template. Mandatory for 'Try &amp; Buy' licensing model.",
      }),
    ),
    licensingModel: t.String({
      description:
        'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
    }),
    maxCheckoutValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
      }),
    ),
    name: t.String({
      description: 'Product Module name that is visible to the end customers in NetLicensing Shop.',
    }),
    nodeSecretMode: t.Optional(
      t.ArrayQuery(t.UnionEnum(['PREDEFINED', 'CLIENT'], { default: 'PREDEFINED' }), {
        description: "Secret Mode. Mandatory for 'Node-Locked' licensing model.",
      }),
    ),
    number: t.Optional(
      t.String({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
      }),
    ),
    productNumber: t.String({
      description:
        'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
    }),
    redThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
      }),
    ),
    yellowThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
      }),
    ),
  }),
  getProductModuleParams: t.Object({ productModuleNumber: t.String() }),
  updateProductModuleParams: t.Object({ productModuleNumber: t.String() }),
  updateProductModuleBody: t.Object({
    active: t.Optional(
      t.BooleanString({
        description:
          "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
      }),
    ),
    licenseTemplate: t.Optional(
      t.ArrayQuery(t.UnionEnum(['TIMEVOLUME', 'FEATURE'], { default: 'TIMEVOLUME' }), {
        description: "License Template. Mandatory for 'Try &amp; Buy' licensing model.",
      }),
    ),
    licensingModel: t.Optional(
      t.String({
        description:
          'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
      }),
    ),
    maxCheckoutValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Product Module name that is visible to the end customers in NetLicensing Shop.',
      }),
    ),
    nodeSecretMode: t.Optional(
      t.ArrayQuery(t.UnionEnum(['PREDEFINED', 'CLIENT'], { default: 'PREDEFINED' }), {
        description: "Secret Mode. Mandatory for 'Node-Locked' licensing model.",
      }),
    ),
    number: t.Optional(t.String({ description: 'New Product Module number (update).' })),
    redThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
      }),
    ),
    yellowThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
      }),
    ),
  }),
  deleteProductModuleParams: t.Object({ productModuleNumber: t.String() }),
  deleteProductModuleQuery: t.Object({ forceCascade: t.Optional(t.Boolean()) }),
} as const

export type ProductmoduleModel = {
  [k in keyof typeof ProductmoduleModel]: UnwrapSchema<(typeof ProductmoduleModel)[k]>
}

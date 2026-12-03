import { t, type UnwrapSchema } from 'elysia'
import { NetlicensingSchema } from '../../components/schemas'

export const ProductModel = {
  listProductsResponse200: t.Array(NetlicensingSchema),
  createProductBody: t.Object({
    active: t.BooleanString({
      description:
        "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
    }),
    description: t.Optional(t.String({ description: 'Product description.' })),
    licenseeAutoCreate: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
      }),
    ),
    licensingInfo: t.Optional(t.String({ description: 'Licensing information.' })),
    name: t.String({
      description:
        'Product name. Together with the version identifies the Product for the end customer.',
    }),
    number: t.Optional(
      t.String({
        description:
          'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
      }),
    ),
    vatMode: t.Optional(
      t.UnionEnum(['GROSS', 'NET'], {
        description: 'Vat mode for Product. Supported types: GROSS, NET',
        default: undefined,
      }),
    ),
    version: t.String({
      description: 'Product version. Convenience parameter, additional to the Product name.',
    }),
  }),
  productNumberParams: t.Object({ productNumber: t.String() }),
  updateProductParams: t.Object({ productNumber: t.String() }),
  updateProductBody: t.Object({
    active: t.Optional(
      t.BooleanString({
        description:
          "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
      }),
    ),
    description: t.Optional(t.String({ description: 'Product description.' })),
    licenseeAutoCreate: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', non-existing Licensees will be created at first validation attempt.",
      }),
    ),
    licensingInfo: t.Optional(t.String({ description: 'Licensing information.' })),
    name: t.Optional(
      t.String({
        description:
          'Product name. Together with the version identifies the Product for the end customer.',
      }),
    ),
    number: t.Optional(t.String({ description: 'New Product number (update)' })),
    vatMode: t.Optional(
      t.UnionEnum(['GROSS', 'NET'], {
        description: 'Vat mode for Product. Supported types: GROSS, NET',
        default: undefined,
      }),
    ),
    version: t.Optional(
      t.String({
        description: 'Product version. Convenience parameter, additional to the Product name.',
      }),
    ),
  }),
  deleteProductParams: t.Object({ productNumber: t.String() }),
  deleteProductQuery: t.Object({ forceCascade: t.Optional(t.Boolean()) }),
} as const

export type ProductModel = {
  [k in keyof typeof ProductModel]: UnwrapSchema<(typeof ProductModel)[k]>
}

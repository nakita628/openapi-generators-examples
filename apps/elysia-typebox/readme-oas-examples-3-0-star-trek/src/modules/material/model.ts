import { t, type UnwrapSchema } from 'elysia'

export const MaterialModel = {
  getMaterialQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getMaterialSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postMaterialSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postMaterialSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Material name' })),
    chemicalCompound: t.Optional(
      t.BooleanString({ description: 'Whether it should be a chemical compound' }),
    ),
    biochemicalCompound: t.Optional(
      t.BooleanString({ description: 'Whether it should be a biochemical compound' }),
    ),
    drug: t.Optional(t.BooleanString({ description: 'Whether it should be a drug' })),
    poisonousSubstance: t.Optional(
      t.BooleanString({ description: 'Whether it should be a poisonous substance' }),
    ),
    explosive: t.Optional(t.BooleanString({ description: 'Whether it should be an explosive' })),
    gemstone: t.Optional(t.BooleanString({ description: 'Whether it should be a gemstone' })),
    alloyOrComposite: t.Optional(
      t.BooleanString({ description: 'Whether it should be an alloy or a composite' }),
    ),
    fuel: t.Optional(t.BooleanString({ description: 'Whether it should be a fuel' })),
    mineral: t.Optional(t.BooleanString({ description: 'Whether it should be a mineral' })),
    preciousMaterial: t.Optional(
      t.BooleanString({ description: 'Whether it should be a precious material' }),
    ),
  }),
} as const

export type MaterialModel = {
  [k in keyof typeof MaterialModel]: UnwrapSchema<(typeof MaterialModel)[k]>
}

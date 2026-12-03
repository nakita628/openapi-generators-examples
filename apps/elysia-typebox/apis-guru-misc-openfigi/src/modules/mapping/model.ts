import { t, type UnwrapSchema } from 'elysia'

export const MappingModel = {
  getMappingValuesByKeyParams: t.Object({
    key: t.UnionEnum(
      [
        'idType',
        'exchCode',
        'micCode',
        'currency',
        'marketSecDes',
        'securityType',
        'securityType2',
      ],
      { default: undefined },
    ),
  }),
  getMappingValuesByKeyResponse200: t.Object({ values: t.Optional(t.Array(t.String())) }),
} as const

export type MappingModel = {
  [k in keyof typeof MappingModel]: UnwrapSchema<(typeof MappingModel)[k]>
}

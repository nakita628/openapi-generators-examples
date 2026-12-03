import { t, type UnwrapSchema } from 'elysia'

export const ScaassociationsModel = {
  getScaAssociationsQuery: t.Object({
    entityType: t.UnionEnum(['accountHolder', 'legalEntity', 'paymentInstrument'], {
      default: undefined,
    }),
    entityId: t.String({ minLength: 1, maxLength: 100 }),
    pageSize: t.Integer({ format: 'int32', minimum: 1, maximum: 10 }),
    pageNumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteScaAssociationsHeaders: t.Object({
    'www-authenticate': t.String({ minLength: 1, maxLength: 20000 }),
  }),
  patchScaAssociationsHeaders: t.Object({
    'www-authenticate': t.String({ minLength: 1, maxLength: 20000 }),
  }),
} as const

export type ScaassociationsModel = {
  [k in keyof typeof ScaassociationsModel]: UnwrapSchema<(typeof ScaassociationsModel)[k]>
}

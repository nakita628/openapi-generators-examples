import { t, type UnwrapSchema } from 'elysia'

export const RecordsModel = { get_records_by_fieldParams: t.Object({ field: t.String() }) } as const

export type RecordsModel = {
  [k in keyof typeof RecordsModel]: UnwrapSchema<(typeof RecordsModel)[k]>
}

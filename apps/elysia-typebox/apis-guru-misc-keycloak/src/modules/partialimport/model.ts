import { t, type UnwrapSchema } from 'elysia'

export const PartialimportModel = {
  postByRealmPartialImportParams: t.Object({ realm: t.String() }),
} as const

export type PartialimportModel = {
  [k in keyof typeof PartialimportModel]: UnwrapSchema<(typeof PartialimportModel)[k]>
}

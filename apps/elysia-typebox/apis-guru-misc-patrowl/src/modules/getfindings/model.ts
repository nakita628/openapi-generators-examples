import { t, type UnwrapSchema } from 'elysia'

export const GetfindingsModel = {
  GetFindingPageParams: t.Object({ scanId: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type GetfindingsModel = {
  [k in keyof typeof GetfindingsModel]: UnwrapSchema<(typeof GetfindingsModel)[k]>
}

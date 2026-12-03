import { t, type UnwrapSchema } from 'elysia'

export const ValidateModel = {
  getValidateNameByNameParams: t.Object({ name: t.String() }),
  getValidateNameByNameHeaders: t.Object({ 'user-agent': t.String() }),
  getValidateUuidByUuidParams: t.Object({ uuid: t.String() }),
  getValidateUuidByUuidHeaders: t.Object({ 'user-agent': t.String() }),
} as const

export type ValidateModel = {
  [k in keyof typeof ValidateModel]: UnwrapSchema<(typeof ValidateModel)[k]>
}

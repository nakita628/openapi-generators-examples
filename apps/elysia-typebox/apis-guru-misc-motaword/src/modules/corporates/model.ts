import { t, type UnwrapSchema } from 'elysia'
import { CorporateAccountSchema } from '../../components/schemas'

export const CorporatesModel = {
  getCorporatesListResponse200: t.Array(CorporateAccountSchema),
  getCorporateByIdParams: t.Object({
    corporateId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAvailableCorporatePermissionsByIdParams: t.Object({
    corporateId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCorporateUserGroupsByIdParams: t.Object({
    corporateId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  saveCorporateUserGroupByIdParams: t.Object({
    corporateId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCorporateUsersByIdParams: t.Object({
    corporateId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type CorporatesModel = {
  [k in keyof typeof CorporatesModel]: UnwrapSchema<(typeof CorporatesModel)[k]>
}

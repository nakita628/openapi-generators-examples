import { t, type UnwrapSchema } from 'elysia'
import { AccountSchema } from '../../components/schemas'

export const InstitutionsModel = {
  getInstitutionsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putInstitutionsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putInstitutionsByIdBody: t.Object({
    currency_code: t.Optional(
      t.String({ example: 'NZD', description: 'A new currency code for the institution.' }),
    ),
    title: t.Optional(
      t.String({ example: 'Bank of Foo', description: 'A new title for the institution.' }),
    ),
  }),
  deleteInstitutionsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteInstitutionsByIdQuery: t.Object({
    merge_into_institution_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getInstitutionsByIdAccountsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getInstitutionsByIdAccountsResponse200: t.Array(AccountSchema),
} as const

export type InstitutionsModel = {
  [k in keyof typeof InstitutionsModel]: UnwrapSchema<(typeof InstitutionsModel)[k]>
}

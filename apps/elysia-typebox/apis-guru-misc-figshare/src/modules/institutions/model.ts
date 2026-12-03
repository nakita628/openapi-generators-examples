import { t, type UnwrapSchema } from 'elysia'
import { ArticleSchema } from '../../components/schemas'

export const InstitutionsModel = {
  institution_articlesParams: t.Object({ institution_string_id: t.String() }),
  institution_articlesQuery: t.Object({ resource_id: t.String(), filename: t.String() }),
  institution_articlesResponse200: t.Array(ArticleSchema),
} as const

export type InstitutionsModel = {
  [k in keyof typeof InstitutionsModel]: UnwrapSchema<(typeof InstitutionsModel)[k]>
}

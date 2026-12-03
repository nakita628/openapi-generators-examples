import { t, type UnwrapSchema } from 'elysia'
import { AssociationSchema } from '../../components/schemas'

export const OwlModel = {
  get_dl_queryParams: t.Object({ query: t.String() }),
  get_dl_queryResponse200: t.Array(AssociationSchema),
  get_sparql_queryParams: t.Object({ query: t.String() }),
  get_sparql_queryResponse200: t.Array(AssociationSchema),
} as const

export type OwlModel = { [k in keyof typeof OwlModel]: UnwrapSchema<(typeof OwlModel)[k]> }

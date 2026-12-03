import { t, type UnwrapSchema } from 'elysia'
import { AssociationSchema } from '../../components/schemas'

export const IndividualModel = {
  get_pedigreeParams: t.Object({ id: t.String() }),
  get_pedigreeResponse200: t.Array(AssociationSchema),
  get_individualParams: t.Object({ id: t.String() }),
  get_individualResponse200: t.Array(AssociationSchema),
} as const

export type IndividualModel = {
  [k in keyof typeof IndividualModel]: UnwrapSchema<(typeof IndividualModel)[k]>
}

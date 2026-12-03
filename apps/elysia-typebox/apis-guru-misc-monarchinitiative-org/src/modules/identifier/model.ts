import { t, type UnwrapSchema } from 'elysia'
import { AssociationSchema } from '../../components/schemas'

export const IdentifierModel = {
  get_identifier_mapperParams: t.Object({ source: t.String(), target: t.String() }),
  get_identifier_mapperResponse200: t.Array(AssociationSchema),
  get_prefix_contractParams: t.Object({ uri: t.String() }),
  get_prefix_expandParams: t.Object({ id: t.String() }),
} as const

export type IdentifierModel = {
  [k in keyof typeof IdentifierModel]: UnwrapSchema<(typeof IdentifierModel)[k]>
}

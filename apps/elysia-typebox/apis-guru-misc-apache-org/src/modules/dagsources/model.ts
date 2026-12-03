import { t, type UnwrapSchema } from 'elysia'

export const DagsourcesModel = {
  get_dag_sourceParams: t.Object({ file_token: t.String() }),
  get_dag_sourceResponse200: t.Object({ content: t.Optional(t.String()) }),
} as const

export type DagsourcesModel = {
  [k in keyof typeof DagsourcesModel]: UnwrapSchema<(typeof DagsourcesModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { ClientInitialAccessPresentationSchema } from '../../components/schemas'

export const ClientsInitialAccessModel = {
  getByRealmClientsInitialAccessParams: t.Object({ realm: t.String() }),
  getByRealmClientsInitialAccessResponse2XX: t.Array(ClientInitialAccessPresentationSchema),
  postByRealmClientsInitialAccessParams: t.Object({ realm: t.String() }),
  deleteByRealmClientsInitialAccessByIdParams: t.Object({ realm: t.String(), id: t.String() }),
} as const

export type ClientsInitialAccessModel = {
  [k in keyof typeof ClientsInitialAccessModel]: UnwrapSchema<(typeof ClientsInitialAccessModel)[k]>
}

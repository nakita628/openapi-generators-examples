import { t, type UnwrapSchema } from 'elysia'

export const AppclientsModel = {
  getAppClientsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postAppClientsHeaders: t.Object({ 'content-type': t.String() }),
  deleteAppClientsByAppClientIdParams: t.Object({ appClientId: t.String() }),
  optionsAppClientsByAppClientIdParams: t.Object({ appClientId: t.String() }),
  patchAppClientsByAppClientIdParams: t.Object({ appClientId: t.String() }),
  patchAppClientsByAppClientIdHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type AppclientsModel = {
  [k in keyof typeof AppclientsModel]: UnwrapSchema<(typeof AppclientsModel)[k]>
}

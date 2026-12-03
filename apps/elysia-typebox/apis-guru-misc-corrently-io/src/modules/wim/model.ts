import { t, type UnwrapSchema } from 'elysia'

export const WimModel = {
  wimstatusQuery: t.Object({ vid: t.Optional(t.String()) }),
  wimstatusResponse200: t.Object({
    wim_started: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1615914297977,
        description: 'Starting time of process',
      }),
    ),
    wim_status: t.Optional(
      t.String({ example: 'Erfolgreiche Prüfung', description: 'Latest Status' }),
    ),
  }),
} as const

export type WimModel = { [k in keyof typeof WimModel]: UnwrapSchema<(typeof WimModel)[k]> }

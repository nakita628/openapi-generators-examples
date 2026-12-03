import { t, type UnwrapSchema } from 'elysia'
import { SquadSchema } from '../../components/schemas'

export const SquadModel = {
  SquadController_findAllQuery: t.Object({
    idAny: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    createdAtGt: t.Optional(t.Date()),
    createdAtLt: t.Optional(t.Date()),
    createdAtGe: t.Optional(t.Date()),
    createdAtLe: t.Optional(t.Date()),
    updatedAtGt: t.Optional(t.Date()),
    updatedAtLt: t.Optional(t.Date()),
    updatedAtGe: t.Optional(t.Date()),
    updatedAtLe: t.Optional(t.Date()),
  }),
  SquadController_findAllResponse200: t.Array(SquadSchema),
  SquadController_findOneParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  SquadController_removeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  SquadController_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type SquadModel = { [k in keyof typeof SquadModel]: UnwrapSchema<(typeof SquadModel)[k]> }

import { t, type UnwrapSchema } from 'elysia'
import { HookSchema, HookTypeSchema } from '../../components/schemas'

export const HooksModel = {
  listHooksBySiteIdQuery: t.Object({
    site_id: t.String(),
    form_id: t.Optional(t.String()),
    event: t.Optional(t.String()),
  }),
  listHooksBySiteIdResponse200: t.Array(HookSchema),
  createHookBySiteIdQuery: t.Object({ site_id: t.String() }),
  getHookParams: t.Object({ hook_id: t.String() }),
  updateHookParams: t.Object({ hook_id: t.String() }),
  deleteHookParams: t.Object({ hook_id: t.String() }),
  enableHookParams: t.Object({ hook_id: t.String() }),
  listHookTypesQuery: t.Object({ site_id: t.Optional(t.String()) }),
  listHookTypesResponse200: t.Array(HookTypeSchema),
} as const

export type HooksModel = { [k in keyof typeof HooksModel]: UnwrapSchema<(typeof HooksModel)[k]> }

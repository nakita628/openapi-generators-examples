import { t, type UnwrapSchema } from 'elysia'

export const AgentsModel = {
  agents_agents_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    parent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  agents_agents_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  agents_agents_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  agents_agents_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  agents_agents_partial_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type AgentsModel = { [k in keyof typeof AgentsModel]: UnwrapSchema<(typeof AgentsModel)[k]> }

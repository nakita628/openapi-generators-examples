import { t, type UnwrapSchema } from 'elysia'
import { SREMemorySchema } from '../../components/schemas'

export const SreAgentModel = {
  listSreMemoriesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: '20 - incident_summary' })),
    service_id: t.Optional(t.String()),
    incident_id: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(['runbook', 'service_profile', 'incident_playbook'], { default: undefined }),
    ),
  }),
  listSreMemoriesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listSreMemoriesResponse200: t.Object({ memories: t.Array(SREMemorySchema) }),
  listSreMemoriesResponse401: t.Unknown(),
  listSreMemoriesResponse403: t.Unknown(),
  listSreMemoriesResponse429: t.Unknown(),
  updateSreMemoryParams: t.Object({ id: t.String() }),
  updateSreMemoryHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateSreMemoryBody: t.Object({
    memory: t.Object({ content: t.String({ description: 'The content of the SRE memory.' }) }),
  }),
  updateSreMemoryResponse200: t.Object({ memory: SREMemorySchema }),
  updateSreMemoryResponse400: t.Unknown(),
  updateSreMemoryResponse401: t.Unknown(),
  updateSreMemoryResponse403: t.Unknown(),
  updateSreMemoryResponse404: t.Unknown(),
  updateSreMemoryResponse429: t.Unknown(),
  deleteSreMemoryParams: t.Object({ id: t.String() }),
  deleteSreMemoryHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteSreMemoryResponse401: t.Unknown(),
  deleteSreMemoryResponse403: t.Unknown(),
  deleteSreMemoryResponse404: t.Unknown(),
  deleteSreMemoryResponse429: t.Unknown(),
} as const

export type SreAgentModel = {
  [k in keyof typeof SreAgentModel]: UnwrapSchema<(typeof SreAgentModel)[k]>
}

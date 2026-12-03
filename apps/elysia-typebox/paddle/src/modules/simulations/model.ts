import { t, type UnwrapSchema } from 'elysia'
import {
  MetaSchema,
  PaginatedMetaSchema,
  SimulationSchema,
  SimulationEventSchema,
  SimulationRunSchema,
  SimulationRunIncludesSchema,
} from '../../components/schemas'

export const SimulationsModel = {
  listSimulationsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    notification_setting_id: t.Optional(t.Array(t.String())),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'archived'], {
          title: 'Status',
          description: 'Whether this entity can be used in Paddle.',
          default: undefined,
        }),
        { default: ['active'] },
      ),
    ),
  }),
  listSimulationsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listSimulationsResponse200: t.Object({
    data: t.Array(SimulationSchema),
    meta: PaginatedMetaSchema,
  }),
  createSimulationResponse201: t.Object({ data: SimulationSchema, meta: MetaSchema }),
  getSimulationParams: t.Object({ simulation_id: t.String() }),
  getSimulationResponse200: t.Object({ data: SimulationSchema, meta: MetaSchema }),
  updateSimulationParams: t.Object({ simulation_id: t.String() }),
  updateSimulationResponse200: t.Object({ data: SimulationSchema, meta: MetaSchema }),
  listSimulationRunsParams: t.Object({ simulation_id: t.String() }),
  listSimulationRunsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    include: t.Optional(t.Array(t.Literal('events'))),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
  }),
  listSimulationRunsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listSimulationRunsResponse200: t.Object({
    data: t.Array(SimulationRunIncludesSchema),
    meta: PaginatedMetaSchema,
  }),
  createSimulationRunParams: t.Object({ simulation_id: t.String() }),
  createSimulationRunResponse201: t.Object({ data: SimulationRunSchema, meta: MetaSchema }),
  getSimulationRunParams: t.Object({ simulation_id: t.String(), simulation_run_id: t.String() }),
  getSimulationRunQuery: t.Object({ include: t.Optional(t.Array(t.Literal('events'))) }),
  getSimulationRunResponse200: t.Object({ data: SimulationRunIncludesSchema, meta: MetaSchema }),
  listSimulationsEventsParams: t.Object({
    simulation_id: t.String(),
    simulation_run_id: t.String(),
  }),
  listSimulationsEventsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
  }),
  listSimulationsEventsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listSimulationsEventsResponse200: t.Object({
    data: t.Array(SimulationEventSchema),
    meta: PaginatedMetaSchema,
  }),
  getSimulationEventParams: t.Object({
    simulation_id: t.String(),
    simulation_run_id: t.String(),
    simulation_event_id: t.String(),
  }),
  getSimulationEventResponse200: t.Object({ data: SimulationEventSchema, meta: MetaSchema }),
  replaySimulationRunEventParams: t.Object({
    simulation_id: t.String(),
    simulation_run_id: t.String(),
    simulation_event_id: t.String(),
  }),
  replaySimulationRunEventResponse202: t.Object({ data: SimulationEventSchema, meta: MetaSchema }),
} as const

export type SimulationsModel = {
  [k in keyof typeof SimulationsModel]: UnwrapSchema<(typeof SimulationsModel)[k]>
}

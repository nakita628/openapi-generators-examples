import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MetaSchema,
  PaginatedMetaSchema,
  SimulationCreateSchema,
  SimulationEventSchema,
  SimulationRunIncludesSchema,
  SimulationRunSchema,
  SimulationSchema,
  SimulationUpdateSchema,
  SimulationsRunIncludeEnumSchema,
  StatusQuerySchema,
} from '../components'

const t = initTRPC.create()

export const simulationsRouter = t.router({
  getSimulations: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'notification_setting_id?': 'string[]',
        'order_by?': 'string',
        'status?': type(StatusQuerySchema).array(),
      }),
    )
    .output(type({ data: type(SimulationSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulations: t.procedure
    .input(SimulationCreateSchema)
    .output(type({ data: SimulationSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationId: t.procedure
    .input(type({ simulation_id: 'string' }))
    .output(type({ data: SimulationSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSimulationsSimulationId: t.procedure
    .input(type({ simulation_id: 'string', body: SimulationUpdateSchema }))
    .output(type({ data: SimulationSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRuns: t.procedure
    .input(
      type({
        simulation_id: 'string',
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'include?': type(SimulationsRunIncludeEnumSchema).array(),
        'order_by?': 'string',
      }),
    )
    .output(type({ data: type(SimulationRunIncludesSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsSimulationIdRuns: t.procedure
    .input(type({ simulation_id: 'string' }))
    .output(type({ data: SimulationRunSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunId: t.procedure
    .input(
      type({
        simulation_id: 'string',
        simulation_run_id: 'string',
        'include?': type(SimulationsRunIncludeEnumSchema).array(),
      }),
    )
    .output(type({ data: SimulationRunIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunIdEvents: t.procedure
    .input(
      type({
        simulation_id: 'string',
        simulation_run_id: 'string',
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'order_by?': 'string',
      }),
    )
    .output(type({ data: type(SimulationEventSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventId: t.procedure
    .input(
      type({ simulation_id: 'string', simulation_run_id: 'string', simulation_event_id: 'string' }),
    )
    .output(type({ data: SimulationEventSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplay: t.procedure
    .input(
      type({ simulation_id: 'string', simulation_run_id: 'string', simulation_event_id: 'string' }),
    )
    .output(type({ data: SimulationEventSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

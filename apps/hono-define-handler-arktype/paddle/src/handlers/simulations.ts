import { Hono } from 'hono'
import {
  getSimulationsHandler,
  postSimulationsHandler,
  getSimulationsSimulationIdHandler,
  patchSimulationsSimulationIdHandler,
  getSimulationsSimulationIdRunsHandler,
  postSimulationsSimulationIdRunsHandler,
  getSimulationsSimulationIdRunsSimulationRunIdHandler,
  getSimulationsSimulationIdRunsSimulationRunIdEventsHandler,
  getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdHandler,
  postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplayHandler,
} from '../routes'

export const simulationsHandler = new Hono()
  .get(
    '/simulations',
    getSimulationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations',
    postSimulationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/simulations/:simulation_id',
    getSimulationsSimulationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/simulations/:simulation_id',
    patchSimulationsSimulationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/simulations/:simulation_id/runs',
    getSimulationsSimulationIdRunsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/:simulation_id/runs',
    postSimulationsSimulationIdRunsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id',
    getSimulationsSimulationIdRunsSimulationRunIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events',
    getSimulationsSimulationIdRunsSimulationRunIdEventsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id',
    getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id/replay',
    postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplayHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )

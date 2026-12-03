import { Hono } from 'hono'
import {
  getTransitionsHandler,
  postTransitionsHandler,
  optionsTransitionsHandler,
  getTransitionsTransitionIdHandler,
  deleteTransitionsTransitionIdHandler,
  optionsTransitionsTransitionIdHandler,
  patchTransitionsTransitionIdHandler,
  getTransitionsTransitionIdExecutionsHandler,
  postTransitionsTransitionIdExecutionsHandler,
  optionsTransitionsTransitionIdExecutionsHandler,
  getTransitionsTransitionIdExecutionsExecutionIdHandler,
  optionsTransitionsTransitionIdExecutionsExecutionIdHandler,
  patchTransitionsTransitionIdExecutionsExecutionIdHandler,
  postTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler,
  optionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler,
} from '../routes'

export const transitionsHandler = new Hono()
  .get(
    '/transitions',
    getTransitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transitions',
    postTransitionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/transitions',
    optionsTransitionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transitions/:transitionId',
    getTransitionsTransitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transitions/:transitionId',
    deleteTransitionsTransitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/transitions/:transitionId',
    optionsTransitionsTransitionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/transitions/:transitionId',
    patchTransitionsTransitionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transitions/:transitionId/executions',
    getTransitionsTransitionIdExecutionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transitions/:transitionId/executions',
    postTransitionsTransitionIdExecutionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/transitions/:transitionId/executions',
    optionsTransitionsTransitionIdExecutionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transitions/:transitionId/executions/:executionId',
    getTransitionsTransitionIdExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/transitions/:transitionId/executions/:executionId',
    optionsTransitionsTransitionIdExecutionsExecutionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/transitions/:transitionId/executions/:executionId',
    patchTransitionsTransitionIdExecutionsExecutionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    postTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .options(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    optionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )

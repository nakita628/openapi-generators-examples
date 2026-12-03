import { Hono } from 'hono'
import {
  getAgentRunnersHandler,
  postAgentRunnersHandler,
  getAgentRunnersAgentRunnerIdHandler,
  deleteAgentRunnersAgentRunnerIdHandler,
  patchAgentRunnersAgentRunnerIdHandler,
  postAgentRunnersAgentRunnerIdStopHandler,
  getAgentRunnersAgentRunnerIdDiffHandler,
  postAgentRunnersAgentRunnerIdArchiveHandler,
  getAgentRunnersAgentRunnerIdSessionsHandler,
  postAgentRunnersAgentRunnerIdSessionsHandler,
  getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler,
  deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler,
  patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler,
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopHandler,
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersHandler,
} from '../routes'

export const agentRunnersHandler = new Hono()
  .get(
    '/agent_runners',
    getAgentRunnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent_runners',
    postAgentRunnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent_runners/:agent_runner_id',
    getAgentRunnersAgentRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/agent_runners/:agent_runner_id',
    deleteAgentRunnersAgentRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/agent_runners/:agent_runner_id',
    patchAgentRunnersAgentRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent_runners/:agent_runner_id/stop',
    postAgentRunnersAgentRunnerIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent_runners/:agent_runner_id/diff',
    getAgentRunnersAgentRunnerIdDiffHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent_runners/:agent_runner_id/archive',
    postAgentRunnersAgentRunnerIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions',
    getAgentRunnersAgentRunnerIdSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions',
    postAgentRunnersAgentRunnerIdSessionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/stop',
    postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/answers',
    postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )

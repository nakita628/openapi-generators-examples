import { Hono } from 'hono'
import {
  postAgentWorkersCreateAgentTokenHandler,
  postAgentWorkersBlacklistTokenHandler,
  postAgentWorkersRemoveBlacklistTokenHandler,
  getAgentWorkersListBlacklistedTokensHandler,
  getAgentWorkersGetMinVersionHandler,
} from '../routes'

export const agentWorkersHandler = new Hono()
  .post(
    '/agent_workers/create_agent_token',
    postAgentWorkersCreateAgentTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent_workers/blacklist_token',
    postAgentWorkersBlacklistTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent_workers/remove_blacklist_token',
    postAgentWorkersRemoveBlacklistTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent_workers/list_blacklisted_tokens',
    getAgentWorkersListBlacklistedTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent_workers/get_min_version',
    getAgentWorkersGetMinVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )

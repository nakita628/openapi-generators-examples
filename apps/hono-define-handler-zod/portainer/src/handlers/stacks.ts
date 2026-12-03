import { Hono } from 'hono'
import {
  getStacksHandler,
  getStacksIdHandler,
  putStacksIdHandler,
  deleteStacksIdHandler,
  putStacksIdAssociateHandler,
  getStacksIdFileHandler,
  postStacksIdGitHandler,
  putStacksIdGitRedeployHandler,
  postStacksIdMigrateHandler,
  postStacksIdStartHandler,
  postStacksIdStopHandler,
  postStacksCreateKubernetesRepositoryHandler,
  postStacksCreateKubernetesStringHandler,
  postStacksCreateKubernetesUrlHandler,
  postStacksCreateStandaloneFileHandler,
  postStacksCreateStandaloneRepositoryHandler,
  postStacksCreateStandaloneStringHandler,
  postStacksCreateSwarmFileHandler,
  postStacksCreateSwarmRepositoryHandler,
  postStacksCreateSwarmStringHandler,
  deleteStacksNameNameHandler,
  postStacksWebhooksWebhookIDHandler,
} from '../routes'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    getStacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stacks/:id',
    getStacksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stacks/:id',
    putStacksIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stacks/:id',
    deleteStacksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stacks/:id/associate',
    putStacksIdAssociateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stacks/:id/file',
    getStacksIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/:id/git',
    postStacksIdGitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stacks/:id/git/redeploy',
    putStacksIdGitRedeployHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/:id/migrate',
    postStacksIdMigrateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/:id/start',
    postStacksIdStartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/:id/stop',
    postStacksIdStopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/create/kubernetes/repository',
    postStacksCreateKubernetesRepositoryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/create/kubernetes/string',
    postStacksCreateKubernetesStringHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/create/kubernetes/url',
    postStacksCreateKubernetesUrlHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/create/standalone/file',
    postStacksCreateStandaloneFileHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/create/standalone/repository',
    postStacksCreateStandaloneRepositoryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/create/standalone/string',
    postStacksCreateStandaloneStringHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/create/swarm/file',
    postStacksCreateSwarmFileHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/create/swarm/repository',
    postStacksCreateSwarmRepositoryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/create/swarm/string',
    postStacksCreateSwarmStringHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stacks/name/:name',
    deleteStacksNameNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/webhooks/:webhookID',
    postStacksWebhooksWebhookIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

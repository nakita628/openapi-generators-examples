import { Hono } from 'hono'
import {
  getV1GoogleServiceAccountsProjectIdHandler,
  getV1ProjectsProjectIdAgentPoolsHandler,
  postV1ProjectsProjectIdAgentPoolsHandler,
  getV1TransferJobsHandler,
  postV1TransferJobsHandler,
  getV1JobNameHandler,
  deleteV1JobNameHandler,
  patchV1JobNameHandler,
  postV1JobNameRunHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameCancelHandler,
  postV1NamePauseHandler,
  postV1NameResumeHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/googleServiceAccounts/:projectId',
    getV1GoogleServiceAccountsProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:projectId/agentPools',
    getV1ProjectsProjectIdAgentPoolsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:projectId/agentPools',
    postV1ProjectsProjectIdAgentPoolsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transferJobs',
    getV1TransferJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/transferJobs',
    postV1TransferJobsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:jobName',
    getV1JobNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:jobName',
    deleteV1JobNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:jobName',
    patchV1JobNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:jobName:run',
    postV1JobNameRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:pause',
    postV1NamePauseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:resume',
    postV1NameResumeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )

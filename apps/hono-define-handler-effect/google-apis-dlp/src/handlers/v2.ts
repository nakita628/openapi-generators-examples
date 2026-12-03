import { Hono } from 'hono'
import {
  getV2InfoTypesHandler,
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  postV2NameActivateHandler,
  postV2NameCancelHandler,
  postV2NameFinishHandler,
  postV2NameHybridInspectHandler,
  postV2ParentContentDeidentifyHandler,
  postV2ParentContentInspectHandler,
  postV2ParentContentReidentifyHandler,
  getV2ParentDeidentifyTemplatesHandler,
  postV2ParentDeidentifyTemplatesHandler,
  getV2ParentDlpJobsHandler,
  postV2ParentDlpJobsHandler,
  postV2ParentImageRedactHandler,
  getV2ParentInfoTypesHandler,
  getV2ParentInspectTemplatesHandler,
  postV2ParentInspectTemplatesHandler,
  getV2ParentJobTriggersHandler,
  postV2ParentJobTriggersHandler,
  getV2ParentStoredInfoTypesHandler,
  postV2ParentStoredInfoTypesHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/infoTypes',
    getV2InfoTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:activate',
    postV2NameActivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:cancel',
    postV2NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:finish',
    postV2NameFinishHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:hybridInspect',
    postV2NameHybridInspectHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/content:deidentify',
    postV2ParentContentDeidentifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/content:inspect',
    postV2ParentContentInspectHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/content:reidentify',
    postV2ParentContentReidentifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/deidentifyTemplates',
    getV2ParentDeidentifyTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/deidentifyTemplates',
    postV2ParentDeidentifyTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/dlpJobs',
    getV2ParentDlpJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/dlpJobs',
    postV2ParentDlpJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/image:redact',
    postV2ParentImageRedactHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/infoTypes',
    getV2ParentInfoTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/inspectTemplates',
    getV2ParentInspectTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/inspectTemplates',
    postV2ParentInspectTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/jobTriggers',
    getV2ParentJobTriggersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/jobTriggers',
    postV2ParentJobTriggersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/storedInfoTypes',
    getV2ParentStoredInfoTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/storedInfoTypes',
    postV2ParentStoredInfoTypesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )

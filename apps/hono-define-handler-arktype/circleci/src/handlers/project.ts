import { Hono } from 'hono'
import {
  getProjectProjectSlugHandler,
  deleteProjectProjectSlugHandler,
  getProjectProjectSlugCheckoutKeyHandler,
  postProjectProjectSlugCheckoutKeyHandler,
  getProjectProjectSlugCheckoutKeyFingerprintHandler,
  deleteProjectProjectSlugCheckoutKeyFingerprintHandler,
  getProjectProjectSlugEnvvarHandler,
  postProjectProjectSlugEnvvarHandler,
  getProjectProjectSlugEnvvarNameHandler,
  deleteProjectProjectSlugEnvvarNameHandler,
  postProjectProjectSlugJobJobNumberCancelHandler,
  getProjectProjectSlugPipelineHandler,
  postProjectProjectSlugPipelineHandler,
  getProjectProjectSlugPipelineMineHandler,
  getProjectProjectSlugPipelinePipelineNumberHandler,
  getProjectProjectSlugScheduleHandler,
  postProjectProjectSlugScheduleHandler,
  getProjectProviderOrganizationProjectSettingsHandler,
  patchProjectProviderOrganizationProjectSettingsHandler,
  postProjectProviderOrganizationProjectPipelineRunHandler,
} from '../routes'

export const projectHandler = new Hono()
  .get(
    '/project/:project-slug',
    getProjectProjectSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project-slug',
    deleteProjectProjectSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project-slug/checkout-key',
    getProjectProjectSlugCheckoutKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project-slug/checkout-key',
    postProjectProjectSlugCheckoutKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project-slug/checkout-key/:fingerprint',
    getProjectProjectSlugCheckoutKeyFingerprintHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project-slug/checkout-key/:fingerprint',
    deleteProjectProjectSlugCheckoutKeyFingerprintHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project-slug/envvar',
    getProjectProjectSlugEnvvarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project-slug/envvar',
    postProjectProjectSlugEnvvarHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project-slug/envvar/:name',
    getProjectProjectSlugEnvvarNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project-slug/envvar/:name',
    deleteProjectProjectSlugEnvvarNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project-slug/job/:job-number/cancel',
    postProjectProjectSlugJobJobNumberCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project-slug/pipeline',
    getProjectProjectSlugPipelineHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project-slug/pipeline',
    postProjectProjectSlugPipelineHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project-slug/pipeline/mine',
    getProjectProjectSlugPipelineMineHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project-slug/pipeline/:pipeline-number',
    getProjectProjectSlugPipelinePipelineNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project-slug/schedule',
    getProjectProjectSlugScheduleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project-slug/schedule',
    postProjectProjectSlugScheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:provider/:organization/:project/settings',
    getProjectProviderOrganizationProjectSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/project/:provider/:organization/:project/settings',
    patchProjectProviderOrganizationProjectSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:provider/:organization/:project/pipeline/run',
    postProjectProviderOrganizationProjectPipelineRunHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

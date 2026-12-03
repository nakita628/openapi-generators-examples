import { Hono } from 'hono'
import {
  getProjectsHandler,
  postProjectsHandler,
  getProjectsProjectIdHandler,
  deleteProjectsProjectIdHandler,
  getProjectsProjectIdSettingsAnalysisConfigurationHandler,
  putProjectsProjectIdSettingsAnalysisConfigurationHandler,
  getProjectsProviderOrgNameHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project-id',
    getProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project-id',
    deleteProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project-id/settings/analysis-configuration',
    getProjectsProjectIdSettingsAnalysisConfigurationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:project-id/settings/analysis-configuration',
    putProjectsProjectIdSettingsAnalysisConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:provider/:org/:name',
    getProjectsProviderOrgNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

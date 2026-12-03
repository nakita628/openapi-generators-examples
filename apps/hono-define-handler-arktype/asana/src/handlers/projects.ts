import { Hono } from 'hono'
import {
  getProjectsProjectGidCustomFieldSettingsHandler,
  postProjectsProjectGidProjectBriefsHandler,
  getProjectsProjectGidProjectMembershipsHandler,
  getProjectsProjectGidProjectPortfolioSettingsHandler,
  getProjectsProjectGidProjectStatusesHandler,
  postProjectsProjectGidProjectStatusesHandler,
  getProjectsHandler,
  postProjectsHandler,
  getProjectsProjectGidHandler,
  putProjectsProjectGidHandler,
  deleteProjectsProjectGidHandler,
  postProjectsProjectGidDuplicateHandler,
  postProjectsProjectGidAddCustomFieldSettingHandler,
  postProjectsProjectGidRemoveCustomFieldSettingHandler,
  getProjectsProjectGidTaskCountsHandler,
  postProjectsProjectGidAddMembersHandler,
  postProjectsProjectGidRemoveMembersHandler,
  postProjectsProjectGidAddFollowersHandler,
  postProjectsProjectGidRemoveFollowersHandler,
  postProjectsProjectGidSaveAsTemplateHandler,
  postProjectsProjectGidRollupHandler,
  getProjectsProjectGidSectionsHandler,
  postProjectsProjectGidSectionsHandler,
  postProjectsProjectGidSectionsInsertHandler,
  getProjectsProjectGidTasksHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects/:project_gid/custom_field_settings',
    getProjectsProjectGidCustomFieldSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/project_briefs',
    postProjectsProjectGidProjectBriefsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_gid/project_memberships',
    getProjectsProjectGidProjectMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_gid/project_portfolio_settings',
    getProjectsProjectGidProjectPortfolioSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_gid/project_statuses',
    getProjectsProjectGidProjectStatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/project_statuses',
    postProjectsProjectGidProjectStatusesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects',
    getProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_gid',
    getProjectsProjectGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:project_gid',
    putProjectsProjectGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_gid',
    deleteProjectsProjectGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/duplicate',
    postProjectsProjectGidDuplicateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/addCustomFieldSetting',
    postProjectsProjectGidAddCustomFieldSettingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/removeCustomFieldSetting',
    postProjectsProjectGidRemoveCustomFieldSettingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_gid/task_counts',
    getProjectsProjectGidTaskCountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/addMembers',
    postProjectsProjectGidAddMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/removeMembers',
    postProjectsProjectGidRemoveMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/addFollowers',
    postProjectsProjectGidAddFollowersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/removeFollowers',
    postProjectsProjectGidRemoveFollowersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/saveAsTemplate',
    postProjectsProjectGidSaveAsTemplateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/rollup',
    postProjectsProjectGidRollupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_gid/sections',
    getProjectsProjectGidSectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/sections',
    postProjectsProjectGidSectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_gid/sections/insert',
    postProjectsProjectGidSectionsInsertHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_gid/tasks',
    getProjectsProjectGidTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

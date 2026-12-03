import { Hono } from 'hono'
import {
  getTemplatesTemplateIDFilesHashHandler,
  getTemplatesHandler,
  getTemplatesTemplateIDHandler,
  deleteTemplatesTemplateIDHandler,
  patchTemplatesTemplateIDHandler,
  getTemplatesTemplateIDBuildsHandler,
  getTemplatesTemplateIDBuildsBuildIDStatusHandler,
  getTemplatesTemplateIDBuildsBuildIDLogsHandler,
  postTemplatesTagsHandler,
  deleteTemplatesTagsHandler,
  getTemplatesTemplateIDTagsHandler,
  getTemplatesTemplateIDTagsGroupsHandler,
  getTemplatesTemplateIDTagsCountHandler,
  getTemplatesTemplateIDTagsExistsHandler,
  getTemplatesTemplateIDTagsTagAssignmentsHandler,
  getTemplatesAliasesAliasHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates/:templateID/files/:hash',
    getTemplatesTemplateIDFilesHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates',
    getTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:templateID',
    getTemplatesTemplateIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/templates/:templateID',
    deleteTemplatesTemplateIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/templates/:templateID',
    patchTemplatesTemplateIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:templateID/builds',
    getTemplatesTemplateIDBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:templateID/builds/:buildID/status',
    getTemplatesTemplateIDBuildsBuildIDStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:templateID/builds/:buildID/logs',
    getTemplatesTemplateIDBuildsBuildIDLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/tags',
    postTemplatesTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/templates/tags',
    deleteTemplatesTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:templateID/tags',
    getTemplatesTemplateIDTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:templateID/tags/groups',
    getTemplatesTemplateIDTagsGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:templateID/tags/count',
    getTemplatesTemplateIDTagsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:templateID/tags/exists',
    getTemplatesTemplateIDTagsExistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:templateID/tags/:tag/assignments',
    getTemplatesTemplateIDTagsTagAssignmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/aliases/:alias',
    getTemplatesAliasesAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

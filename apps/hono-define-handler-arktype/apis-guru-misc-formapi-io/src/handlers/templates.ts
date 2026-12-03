import { Hono } from 'hono'
import {
  getTemplatesHandler,
  postTemplatesHandler,
  getTemplatesTemplateIdHandler,
  putTemplatesTemplateIdHandler,
  putTemplatesTemplateIdAddFieldsHandler,
  postTemplatesTemplateIdCopyHandler,
  postTemplatesTemplateIdMoveHandler,
  getTemplatesTemplateIdSchemaHandler,
  getTemplatesTemplateIdSubmissionsHandler,
  postTemplatesTemplateIdSubmissionsHandler,
  postTemplatesTemplateIdSubmissionsBatchHandler,
  getTemplatesTemplateIdFullTrueHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    getTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates',
    postTemplatesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:template_id',
    getTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/templates/:template_id',
    putTemplatesTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/templates/:template_id/add_fields',
    putTemplatesTemplateIdAddFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_id/copy',
    postTemplatesTemplateIdCopyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_id/move',
    postTemplatesTemplateIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:template_id/schema',
    getTemplatesTemplateIdSchemaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:template_id/submissions',
    getTemplatesTemplateIdSubmissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_id/submissions',
    postTemplatesTemplateIdSubmissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_id/submissions/batch',
    postTemplatesTemplateIdSubmissionsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:template_id?full=true',
    getTemplatesTemplateIdFullTrueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

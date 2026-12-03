import { Hono } from 'hono'
import {
  getExperimentTemplatesHandler,
  postExperimentTemplatesHandler,
  getExperimentTemplatesIdHandler,
  deleteExperimentTemplatesIdHandler,
  patchExperimentTemplatesIdHandler,
} from '../routes'

export const experimentTemplatesHandler = new Hono()
  .get(
    '/experimentTemplates',
    getExperimentTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/experimentTemplates',
    postExperimentTemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/experimentTemplates/:id',
    getExperimentTemplatesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/experimentTemplates/:id',
    deleteExperimentTemplatesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/experimentTemplates/:id',
    patchExperimentTemplatesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )

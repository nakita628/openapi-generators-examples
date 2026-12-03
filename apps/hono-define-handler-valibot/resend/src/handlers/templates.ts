import { Hono } from 'hono'
import {
  getTemplatesHandler,
  postTemplatesHandler,
  getTemplatesIdHandler,
  deleteTemplatesIdHandler,
  patchTemplatesIdHandler,
  postTemplatesIdPublishHandler,
  postTemplatesIdDuplicateHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    getTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates',
    postTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:id',
    getTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/templates/:id',
    deleteTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/templates/:id',
    patchTemplatesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:id/publish',
    postTemplatesIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:id/duplicate',
    postTemplatesIdDuplicateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

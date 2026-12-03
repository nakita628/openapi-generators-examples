import { Hono } from 'hono'
import {
  getTemplatesHandler,
  postTemplatesIdFileHandler,
  getTemplatesHelmHandler,
  getTemplatesHelmCommandHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    getTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:id/file',
    postTemplatesIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/helm',
    getTemplatesHelmHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/helm/:command',
    getTemplatesHelmCommandHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

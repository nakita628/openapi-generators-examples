import { Hono } from 'hono'
import {
  getApiHandler,
  getApiProjectsIdFormatHandler,
  getApiProjectsFormatHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api',
    getApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/projects/:id:.format',
    getApiProjectsIdFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/projects:.format',
    getApiProjectsFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

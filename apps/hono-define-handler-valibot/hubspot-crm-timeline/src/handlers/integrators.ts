import { Hono } from 'hono'
import {
  postIntegratorsTimeline202609EventsHandler,
  postIntegratorsTimeline202609EventsBatchHandler,
  postIntegratorsTimeline202609TypesProjectsHandler,
} from '../routes'

export const integratorsHandler = new Hono()
  .post(
    '/integrators/timeline/2026-09/events',
    postIntegratorsTimeline202609EventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrators/timeline/2026-09/events/batch',
    postIntegratorsTimeline202609EventsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrators/timeline/2026-09/types/projects',
    postIntegratorsTimeline202609TypesProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

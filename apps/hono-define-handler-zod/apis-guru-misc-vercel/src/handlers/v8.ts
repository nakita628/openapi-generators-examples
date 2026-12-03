import { Hono } from 'hono'
import {
  postV8ArtifactsHandler,
  postV8ArtifactsEventsHandler,
  getV8ArtifactsStatusHandler,
  getV8ArtifactsHashHandler,
  putV8ArtifactsHashHandler,
  headV8ArtifactsHashHandler,
} from '../routes'

export const v8Handler = new Hono()
  .post(
    '/v8/artifacts',
    postV8ArtifactsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v8/artifacts/events',
    postV8ArtifactsEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v8/artifacts/status',
    getV8ArtifactsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v8/artifacts/:hash',
    getV8ArtifactsHashHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v8/artifacts/:hash',
    putV8ArtifactsHashHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/v8/artifacts/:hash',
    headV8ArtifactsHashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

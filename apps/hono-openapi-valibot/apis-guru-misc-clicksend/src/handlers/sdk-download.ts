import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const sdkDownloadHandler = new Hono().get(
  '/sdk-download/:type',
  describeRoute({
    description: '',
    operationId: 'SDK Download',
    responses: { '200': { description: 'OK', headers: {} } },
    summary: 'SDK Download',
    tags: ['SDK'],
  }),
  validator('param', v.object({ type: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

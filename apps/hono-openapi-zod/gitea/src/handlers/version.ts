import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { ServerVersionResponse } from '../components'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    operationId: 'getVersion',
    responses: { '200': ServerVersionResponse },
    summary: 'Returns the version of the Gitea application',
    tags: ['miscellaneous'],
  }),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import {
  get20170331TagsARNHandler,
  post20170331TagsARNHandler,
  delete20170331TagsARNTagKeysHandler,
} from '../routes'

export const _20170331Handler = new Hono()
  .get(
    '/2017-03-31/tags/:ARN',
    get20170331TagsARNHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2017-03-31/tags/:ARN',
    post20170331TagsARNHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2017-03-31/tags/:ARN#tagKeys',
    delete20170331TagsARNTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getChecksHandler,
  postChecksHandler,
  getChecksCheckIDHandler,
  putChecksCheckIDHandler,
  deleteChecksCheckIDHandler,
  patchChecksCheckIDHandler,
  getChecksCheckIDLabelsHandler,
  postChecksCheckIDLabelsHandler,
  deleteChecksCheckIDLabelsLabelIDHandler,
  getChecksCheckIDQueryHandler,
} from '../routes'

export const checksHandler = new Hono()
  .get(
    '/checks',
    getChecksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/checks',
    postChecksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checks/:checkID',
    getChecksCheckIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/checks/:checkID',
    putChecksCheckIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/checks/:checkID',
    deleteChecksCheckIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/checks/:checkID',
    patchChecksCheckIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checks/:checkID/labels',
    getChecksCheckIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/checks/:checkID/labels',
    postChecksCheckIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/checks/:checkID/labels/:labelID',
    deleteChecksCheckIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checks/:checkID/query',
    getChecksCheckIDQueryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

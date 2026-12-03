import { Hono } from 'hono'
import {
  getRetargetingHandler,
  postRetargetingHandler,
  getRetargetingCountHandler,
  getRetargetingIdHandler,
  postRetargetingIdHandler,
  deleteRetargetingIdHandler,
  getRetargetingIdDatapointsHandler,
  getRetargetingIdDatapointsCountHandler,
} from '../routes'

export const retargetingHandler = new Hono()
  .get(
    '/retargeting',
    getRetargetingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/retargeting',
    postRetargetingHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retargeting/count',
    getRetargetingCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retargeting/:id',
    getRetargetingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/retargeting/:id',
    postRetargetingIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/retargeting/:id',
    deleteRetargetingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retargeting/:id/datapoints',
    getRetargetingIdDatapointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retargeting/:id/datapoints/count',
    getRetargetingIdDatapointsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

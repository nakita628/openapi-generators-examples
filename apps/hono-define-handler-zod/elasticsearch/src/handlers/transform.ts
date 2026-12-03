import { Hono } from 'hono'
import {
  getTransformTransformIdHandler,
  putTransformTransformIdHandler,
  deleteTransformTransformIdHandler,
  getTransformNodeStatsHandler,
  getTransformHandler,
  getTransformTransformIdStatsHandler,
  getTransformTransformIdPreviewHandler,
  postTransformTransformIdPreviewHandler,
  getTransformPreviewHandler,
  postTransformPreviewHandler,
  postTransformTransformIdResetHandler,
  postTransformTransformIdScheduleNowHandler,
  postTransformSetUpgradeModeHandler,
  postTransformTransformIdStartHandler,
  postTransformTransformIdStopHandler,
  postTransformTransformIdUpdateHandler,
  postTransformUpgradeHandler,
} from '../routes'

export const transformHandler = new Hono()
  .get(
    '/_transform/:transform_id',
    getTransformTransformIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_transform/:transform_id',
    putTransformTransformIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_transform/:transform_id',
    deleteTransformTransformIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_transform/_node_stats',
    getTransformNodeStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_transform',
    getTransformHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_transform/:transform_id/_stats',
    getTransformTransformIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_transform/:transform_id/_preview',
    getTransformTransformIdPreviewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_transform/:transform_id/_preview',
    postTransformTransformIdPreviewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_transform/_preview',
    getTransformPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_transform/_preview',
    postTransformPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_transform/:transform_id/_reset',
    postTransformTransformIdResetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_transform/:transform_id/_schedule_now',
    postTransformTransformIdScheduleNowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_transform/set_upgrade_mode',
    postTransformSetUpgradeModeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_transform/:transform_id/_start',
    postTransformTransformIdStartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_transform/:transform_id/_stop',
    postTransformTransformIdStopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_transform/:transform_id/_update',
    postTransformTransformIdUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_transform/_upgrade',
    postTransformUpgradeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

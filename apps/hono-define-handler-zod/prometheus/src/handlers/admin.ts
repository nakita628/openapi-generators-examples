import { Hono } from 'hono'
import {
  putAdminTsdbDeleteSeriesHandler,
  postAdminTsdbDeleteSeriesHandler,
  putAdminTsdbCleanTombstonesHandler,
  postAdminTsdbCleanTombstonesHandler,
  putAdminTsdbSnapshotHandler,
  postAdminTsdbSnapshotHandler,
} from '../routes'

export const adminHandler = new Hono()
  .put(
    '/admin/tsdb/delete_series',
    putAdminTsdbDeleteSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/tsdb/delete_series',
    postAdminTsdbDeleteSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/tsdb/clean_tombstones',
    putAdminTsdbCleanTombstonesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/tsdb/clean_tombstones',
    postAdminTsdbCleanTombstonesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/tsdb/snapshot',
    putAdminTsdbSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/tsdb/snapshot',
    postAdminTsdbSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getArchiveDeleteHandler,
  getArchiveDeleteNetworkHandler,
  getArchiveExportHandler,
  getArchiveListHandler,
} from '../routes'

export const archiveHandler = new Hono()
  .get(
    '/archive/delete',
    getArchiveDeleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/archive/delete/network',
    getArchiveDeleteNetworkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/archive/export',
    getArchiveExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/archive/list',
    getArchiveListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

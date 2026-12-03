import { Hono } from 'hono'
import {
  getActionRestoreImageFromRecycleBinHandler,
  postActionRestoreImageFromRecycleBinHandler,
} from '../routes'

export const actionRestoreImageFromRecycleBinHandler = new Hono()
  .get(
    '/#Action=RestoreImageFromRecycleBin',
    getActionRestoreImageFromRecycleBinHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreImageFromRecycleBin',
    postActionRestoreImageFromRecycleBinHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getActionImportVolumeHandler, postActionImportVolumeHandler } from '../routes'

export const actionImportVolumeHandler = new Hono()
  .get(
    '/#Action=ImportVolume',
    getActionImportVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ImportVolume',
    postActionImportVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

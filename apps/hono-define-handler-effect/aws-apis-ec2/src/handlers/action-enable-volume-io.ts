import { Hono } from 'hono'
import { getActionEnableVolumeIOHandler, postActionEnableVolumeIOHandler } from '../routes'

export const actionEnableVolumeIoHandler = new Hono()
  .get(
    '/#Action=EnableVolumeIO',
    getActionEnableVolumeIOHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableVolumeIO',
    postActionEnableVolumeIOHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

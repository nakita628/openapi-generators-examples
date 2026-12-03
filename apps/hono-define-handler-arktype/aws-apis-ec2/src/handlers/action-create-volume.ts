import { Hono } from 'hono'
import { getActionCreateVolumeHandler, postActionCreateVolumeHandler } from '../routes'

export const actionCreateVolumeHandler = new Hono()
  .get(
    '/#Action=CreateVolume',
    getActionCreateVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVolume',
    postActionCreateVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

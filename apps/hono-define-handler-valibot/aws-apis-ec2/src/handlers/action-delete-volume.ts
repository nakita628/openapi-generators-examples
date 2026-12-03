import { Hono } from 'hono'
import { getActionDeleteVolumeHandler, postActionDeleteVolumeHandler } from '../routes'

export const actionDeleteVolumeHandler = new Hono()
  .get(
    '/#Action=DeleteVolume',
    getActionDeleteVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVolume',
    postActionDeleteVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getActionModifyVolumeHandler, postActionModifyVolumeHandler } from '../routes'

export const actionModifyVolumeHandler = new Hono()
  .get(
    '/#Action=ModifyVolume',
    getActionModifyVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVolume',
    postActionModifyVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

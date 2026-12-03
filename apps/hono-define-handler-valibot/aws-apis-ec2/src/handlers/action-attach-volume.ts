import { Hono } from 'hono'
import { getActionAttachVolumeHandler, postActionAttachVolumeHandler } from '../routes'

export const actionAttachVolumeHandler = new Hono()
  .get(
    '/#Action=AttachVolume',
    getActionAttachVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachVolume',
    postActionAttachVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

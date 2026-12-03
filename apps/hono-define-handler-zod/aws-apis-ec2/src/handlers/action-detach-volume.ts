import { Hono } from 'hono'
import { getActionDetachVolumeHandler, postActionDetachVolumeHandler } from '../routes'

export const actionDetachVolumeHandler = new Hono()
  .get(
    '/#Action=DetachVolume',
    getActionDetachVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachVolume',
    postActionDetachVolumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

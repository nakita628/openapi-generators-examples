import { Hono } from 'hono'
import { postConvertVolumeHandler } from '../routes'

export const convertVolumeHandler = new Hono().post(
  '/ConvertVolume',
  postConvertVolumeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

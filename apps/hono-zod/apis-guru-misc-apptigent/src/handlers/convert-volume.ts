import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertVolumeSchema } from '../components'

export const convertVolumeHandler = new Hono().post(
  '/ConvertVolume',
  sValidator('json', InputConvertVolumeSchema),
  (c) => { throw new Error('Not implemented') },
)

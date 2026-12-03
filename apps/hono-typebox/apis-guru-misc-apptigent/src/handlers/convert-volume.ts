import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertVolumeSchema } from '../components'

export const convertVolumeHandler = new Hono().post(
  '/ConvertVolume',
  tbValidator('json', InputConvertVolumeSchema),
  (c) => { throw new Error('Not implemented') },
)

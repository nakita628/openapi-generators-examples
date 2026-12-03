import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertVolumeSchema } from '../components'

export const convertVolumeHandler = new Hono().post(
  '/ConvertVolume',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertVolumeSchema)),
  (c) => { throw new Error('Not implemented') },
)

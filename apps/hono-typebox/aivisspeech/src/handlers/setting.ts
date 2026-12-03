import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BodySettingPostSettingPostSchema } from '../components'

export const settingHandler = new Hono()
  .get('/setting', (c) => { throw new Error('Not implemented') })
  .post('/setting', tbValidator('form', BodySettingPostSettingPostSchema), (c) => { throw new Error('Not implemented') })

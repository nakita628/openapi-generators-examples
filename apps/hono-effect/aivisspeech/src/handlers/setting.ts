import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BodySettingPostSettingPostSchema } from '../components'

export const settingHandler = new Hono()
  .get('/setting', (c) => { throw new Error('Not implemented') })
  .post(
    '/setting',
    sValidator('form', Schema.toStandardSchemaV1(BodySettingPostSettingPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )

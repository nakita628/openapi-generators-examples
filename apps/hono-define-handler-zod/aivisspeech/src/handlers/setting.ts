import { Hono } from 'hono'
import { getSettingHandler, postSettingHandler } from '../routes'

export const settingHandler = new Hono()
  .get(
    '/setting',
    getSettingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setting',
    postSettingHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )

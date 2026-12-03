import { Hono } from 'hono'
import { postSetdefaultpermissionversionHandler } from '../routes'

export const setdefaultpermissionversionHandler = new Hono().post(
  '/setdefaultpermissionversion',
  postSetdefaultpermissionversionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

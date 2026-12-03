import { Hono } from 'hono'
import { postCreatepermissionversionHandler } from '../routes'

export const createpermissionversionHandler = new Hono().post(
  '/createpermissionversion',
  postCreatepermissionversionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

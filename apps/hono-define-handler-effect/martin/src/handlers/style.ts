import { Hono } from 'hono'
import {
  getStyleStyleIdHandler,
  getStyleStyleIdZXYFormatHandler,
  getStyleStyleIdStaticCameraSizeFormatHandler,
  postStyleStyleIdStaticCameraSizeFormatHandler,
} from '../routes'

export const styleHandler = new Hono()
  .get(
    '/style/:style_id',
    getStyleStyleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/style/:style_id/:z/:x/:y.:format',
    getStyleStyleIdZXYFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/style/:style_id/static/:camera/:size.:format',
    getStyleStyleIdStaticCameraSizeFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/style/:style_id/static/:camera/:size.:format',
    postStyleStyleIdStaticCameraSizeFormatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

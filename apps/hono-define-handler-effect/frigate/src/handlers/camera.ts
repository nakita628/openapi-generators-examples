import { Hono } from 'hono'
import {
  putCameraCameraNameSetFeatureSubCommandHandler,
  putCameraCameraNameSetFeatureHandler,
} from '../routes'

export const cameraHandler = new Hono()
  .put(
    '/camera/:camera_name/set/:feature/:sub_command',
    putCameraCameraNameSetFeatureSubCommandHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/camera/:camera_name/set/:feature',
    putCameraCameraNameSetFeatureHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )

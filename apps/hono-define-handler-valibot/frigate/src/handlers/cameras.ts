import { Hono } from 'hono'
import { deleteCamerasCameraNameHandler } from '../routes'

export const camerasHandler = new Hono().delete(
  '/cameras/:camera_name',
  deleteCamerasCameraNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)

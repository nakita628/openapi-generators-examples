import { Hono } from 'hono'
import { getTriggersStatusCameraNameHandler } from '../routes'

export const triggersHandler = new Hono().get(
  '/triggers/status/:camera_name',
  getTriggersStatusCameraNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)

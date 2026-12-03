import { Hono } from 'hono'
import { postUpdateRobotApplicationHandler } from '../routes'

export const updateRobotApplicationHandler = new Hono().post(
  '/updateRobotApplication',
  postUpdateRobotApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

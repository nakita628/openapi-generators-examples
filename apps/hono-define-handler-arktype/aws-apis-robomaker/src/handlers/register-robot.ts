import { Hono } from 'hono'
import { postRegisterRobotHandler } from '../routes'

export const registerRobotHandler = new Hono().post(
  '/registerRobot',
  postRegisterRobotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

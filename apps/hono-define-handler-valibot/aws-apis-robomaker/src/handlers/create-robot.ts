import { Hono } from 'hono'
import { postCreateRobotHandler } from '../routes'

export const createRobotHandler = new Hono().post(
  '/createRobot',
  postCreateRobotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

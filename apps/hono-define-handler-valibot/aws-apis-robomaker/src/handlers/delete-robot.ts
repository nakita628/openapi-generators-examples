import { Hono } from 'hono'
import { postDeleteRobotHandler } from '../routes'

export const deleteRobotHandler = new Hono().post(
  '/deleteRobot',
  postDeleteRobotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

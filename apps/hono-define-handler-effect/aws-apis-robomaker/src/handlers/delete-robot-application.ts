import { Hono } from 'hono'
import { postDeleteRobotApplicationHandler } from '../routes'

export const deleteRobotApplicationHandler = new Hono().post(
  '/deleteRobotApplication',
  postDeleteRobotApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postCreateRobotApplicationHandler } from '../routes'

export const createRobotApplicationHandler = new Hono().post(
  '/createRobotApplication',
  postCreateRobotApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

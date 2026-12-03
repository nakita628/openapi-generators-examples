import { Hono } from 'hono'
import { postCreateRobotApplicationVersionHandler } from '../routes'

export const createRobotApplicationVersionHandler = new Hono().post(
  '/createRobotApplicationVersion',
  postCreateRobotApplicationVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

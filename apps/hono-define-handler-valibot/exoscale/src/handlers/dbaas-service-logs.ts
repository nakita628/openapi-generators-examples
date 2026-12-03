import { Hono } from 'hono'
import { postDbaasServiceLogsServiceNameHandler } from '../routes'

export const dbaasServiceLogsHandler = new Hono().post(
  '/dbaas-service-logs/:service-name',
  postDbaasServiceLogsServiceNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)

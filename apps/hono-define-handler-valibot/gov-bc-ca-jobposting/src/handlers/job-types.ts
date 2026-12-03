import { Hono } from 'hono'
import { getJobTypesHandler } from '../routes'

export const jobTypesHandler = new Hono().get(
  '/jobTypes',
  getJobTypesHandler(async (c) => { throw new Error('Not implemented') }),
)

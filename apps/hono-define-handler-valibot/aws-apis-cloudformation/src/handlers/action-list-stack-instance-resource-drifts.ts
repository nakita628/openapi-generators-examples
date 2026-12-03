import { Hono } from 'hono'
import {
  getActionListStackInstanceResourceDriftsHandler,
  postActionListStackInstanceResourceDriftsHandler,
} from '../routes'

export const actionListStackInstanceResourceDriftsHandler = new Hono()
  .get(
    '/#Action=ListStackInstanceResourceDrifts',
    getActionListStackInstanceResourceDriftsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListStackInstanceResourceDrifts',
    postActionListStackInstanceResourceDriftsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

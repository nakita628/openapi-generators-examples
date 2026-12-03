import { Hono } from 'hono'
import {
  getActionDeauthorizeDataShareHandler,
  postActionDeauthorizeDataShareHandler,
} from '../routes'

export const actionDeauthorizeDataShareHandler = new Hono()
  .get(
    '/#Action=DeauthorizeDataShare',
    getActionDeauthorizeDataShareHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeauthorizeDataShare',
    postActionDeauthorizeDataShareHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

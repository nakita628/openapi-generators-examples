import { Hono } from 'hono'
import {
  getActionDisableVgwRoutePropagationHandler,
  postActionDisableVgwRoutePropagationHandler,
} from '../routes'

export const actionDisableVgwRoutePropagationHandler = new Hono()
  .get(
    '/#Action=DisableVgwRoutePropagation',
    getActionDisableVgwRoutePropagationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableVgwRoutePropagation',
    postActionDisableVgwRoutePropagationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getActionEnableVgwRoutePropagationHandler,
  postActionEnableVgwRoutePropagationHandler,
} from '../routes'

export const actionEnableVgwRoutePropagationHandler = new Hono()
  .get(
    '/#Action=EnableVgwRoutePropagation',
    getActionEnableVgwRoutePropagationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableVgwRoutePropagation',
    postActionEnableVgwRoutePropagationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

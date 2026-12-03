import { Hono } from 'hono'
import {
  getActionSetEndpointAttributesHandler,
  postActionSetEndpointAttributesHandler,
} from '../routes'

export const actionSetEndpointAttributesHandler = new Hono()
  .get(
    '/#Action=SetEndpointAttributes',
    getActionSetEndpointAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetEndpointAttributes',
    postActionSetEndpointAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

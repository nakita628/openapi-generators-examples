import { Hono } from 'hono'
import {
  getActionGetEndpointAttributesHandler,
  postActionGetEndpointAttributesHandler,
} from '../routes'

export const actionGetEndpointAttributesHandler = new Hono()
  .get(
    '/#Action=GetEndpointAttributes',
    getActionGetEndpointAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetEndpointAttributes',
    postActionGetEndpointAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

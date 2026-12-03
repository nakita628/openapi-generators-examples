import { Hono } from 'hono'
import {
  getActionUpdateDomainEndpointOptionsHandler,
  postActionUpdateDomainEndpointOptionsHandler,
} from '../routes'

export const actionUpdateDomainEndpointOptionsHandler = new Hono()
  .get(
    '/#Action=UpdateDomainEndpointOptions',
    getActionUpdateDomainEndpointOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateDomainEndpointOptions',
    postActionUpdateDomainEndpointOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

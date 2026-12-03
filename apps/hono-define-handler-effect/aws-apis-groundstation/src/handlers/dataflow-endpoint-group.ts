import { Hono } from 'hono'
import {
  getDataflowEndpointGroupHandler,
  postDataflowEndpointGroupHandler,
  getDataflowEndpointGroupDataflowEndpointGroupIdHandler,
  deleteDataflowEndpointGroupDataflowEndpointGroupIdHandler,
} from '../routes'

export const dataflowEndpointGroupHandler = new Hono()
  .get(
    '/dataflowEndpointGroup',
    getDataflowEndpointGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dataflowEndpointGroup',
    postDataflowEndpointGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataflowEndpointGroup/:dataflowEndpointGroupId',
    getDataflowEndpointGroupDataflowEndpointGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dataflowEndpointGroup/:dataflowEndpointGroupId',
    deleteDataflowEndpointGroupDataflowEndpointGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

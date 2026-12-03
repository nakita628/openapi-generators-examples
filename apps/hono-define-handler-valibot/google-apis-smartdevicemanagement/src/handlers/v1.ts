import { Hono } from 'hono'
import {
  getV1NameHandler,
  postV1NameExecuteCommandHandler,
  getV1ParentDevicesHandler,
  getV1ParentRoomsHandler,
  getV1ParentStructuresHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:executeCommand',
    postV1NameExecuteCommandHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/devices',
    getV1ParentDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/rooms',
    getV1ParentRoomsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/structures',
    getV1ParentStructuresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

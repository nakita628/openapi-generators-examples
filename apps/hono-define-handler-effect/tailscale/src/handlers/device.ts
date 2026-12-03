import { Hono } from 'hono'
import {
  getDeviceDeviceIdHandler,
  deleteDeviceDeviceIdHandler,
  postDeviceDeviceIdExpireHandler,
  getDeviceDeviceIdRoutesHandler,
  postDeviceDeviceIdRoutesHandler,
  postDeviceDeviceIdAuthorizedHandler,
  postDeviceDeviceIdNameHandler,
  postDeviceDeviceIdTagsHandler,
  postDeviceDeviceIdKeyHandler,
  postDeviceDeviceIdIpHandler,
  getDeviceDeviceIdAttributesHandler,
  postDeviceDeviceIdAttributesAttributeKeyHandler,
  deleteDeviceDeviceIdAttributesAttributeKeyHandler,
  getDeviceDeviceIdDeviceInvitesHandler,
  postDeviceDeviceIdDeviceInvitesHandler,
} from '../routes'

export const deviceHandler = new Hono()
  .get(
    '/device/:deviceId',
    getDeviceDeviceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/device/:deviceId',
    deleteDeviceDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device/:deviceId/expire',
    postDeviceDeviceIdExpireHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/device/:deviceId/routes',
    getDeviceDeviceIdRoutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device/:deviceId/routes',
    postDeviceDeviceIdRoutesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device/:deviceId/authorized',
    postDeviceDeviceIdAuthorizedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device/:deviceId/name',
    postDeviceDeviceIdNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device/:deviceId/tags',
    postDeviceDeviceIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device/:deviceId/key',
    postDeviceDeviceIdKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device/:deviceId/ip',
    postDeviceDeviceIdIpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/device/:deviceId/attributes',
    getDeviceDeviceIdAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device/:deviceId/attributes/:attributeKey',
    postDeviceDeviceIdAttributesAttributeKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/device/:deviceId/attributes/:attributeKey',
    deleteDeviceDeviceIdAttributesAttributeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/device/:deviceId/device-invites',
    getDeviceDeviceIdDeviceInvitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device/:deviceId/device-invites',
    postDeviceDeviceIdDeviceInvitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getApiV1ActionsServiceIdHandler,
  getApiV1ActionsServiceIdActionIdHandler,
  postApiV1ActionsServiceIdActionIdExecHandler,
  getApiV1ActionsServiceIdActionIdHelpHandler,
  getApiV1LoginHandler,
  getApiV1LogoutHandler,
  getApiV1ServicesHandler,
  postApiV1ServicesHandler,
  getApiV1ServicesServiceIdHandler,
  deleteApiV1ServicesServiceIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/actions/:serviceId',
    getApiV1ActionsServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId',
    getApiV1ActionsServiceIdActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/actions/:serviceId/:actionId/exec',
    postApiV1ActionsServiceIdActionIdExecHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId/help',
    getApiV1ActionsServiceIdActionIdHelpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/login',
    getApiV1LoginHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/logout',
    getApiV1LogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/services',
    getApiV1ServicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/services',
    postApiV1ServicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/services/:serviceId',
    getApiV1ServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/services/:serviceId',
    deleteApiV1ServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

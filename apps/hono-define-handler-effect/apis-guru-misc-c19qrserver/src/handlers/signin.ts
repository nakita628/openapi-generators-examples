import { Hono } from 'hono'
import {
  postSigninHandler,
  getSigninSigninIdHandler,
  putSigninSigninIdHandler,
  deleteSigninSigninIdHandler,
} from '../routes'

export const signinHandler = new Hono()
  .post(
    '/signin',
    postSigninHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signin/:signinId',
    getSigninSigninIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/signin/:signinId',
    putSigninSigninIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/signin/:signinId',
    deleteSigninSigninIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

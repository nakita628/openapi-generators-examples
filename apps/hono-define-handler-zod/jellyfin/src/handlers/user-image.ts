import { Hono } from 'hono'
import {
  getUserImageHandler,
  postUserImageHandler,
  deleteUserImageHandler,
  headUserImageHandler,
} from '../routes'

export const userImageHandler = new Hono()
  .get(
    '/UserImage',
    getUserImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/UserImage',
    postUserImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/UserImage',
    deleteUserImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/UserImage',
    headUserImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

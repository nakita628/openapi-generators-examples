import { Hono } from 'hono'
import {
  getUserUserIdHandler,
  putUserUserIdHandler,
  deleteUserUserIdHandler,
  patchUserUserIdHandler,
  getUserUserIdPermissionsHandler,
  getUserUserIdTagTagIdHandler,
  putUserUserIdTagTagIdHandler,
  deleteUserUserIdTagTagIdHandler,
  getUserUserIdTagsHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/User/:UserId',
    getUserUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/User/:UserId',
    putUserUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/User/:UserId',
    deleteUserUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/User/:UserId',
    patchUserUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/User/:UserId/Permissions',
    getUserUserIdPermissionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/User/:UserId/Tag/:TagId',
    getUserUserIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/User/:UserId/Tag/:TagId',
    putUserUserIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/User/:UserId/Tag/:TagId',
    deleteUserUserIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/User/:UserId/Tags',
    getUserUserIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

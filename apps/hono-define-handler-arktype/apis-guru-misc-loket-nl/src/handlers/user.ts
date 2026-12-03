import { Hono } from 'hono'
import {
  getUserHandler,
  putUserHandler,
  getUserFiltersettingsEmployerIdHandler,
  putUserFiltersettingsEmployerIdHandler,
  getUserPhotoHandler,
  postUserPhotoHandler,
  deleteUserPhotoHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user',
    getUserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user',
    putUserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/filtersettings/:employerId',
    getUserFiltersettingsEmployerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/filtersettings/:employerId',
    putUserFiltersettingsEmployerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/photo',
    getUserPhotoHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/photo',
    postUserPhotoHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/photo',
    deleteUserPhotoHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )

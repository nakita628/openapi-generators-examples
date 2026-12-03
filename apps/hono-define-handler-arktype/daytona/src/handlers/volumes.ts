import { Hono } from 'hono'
import {
  getVolumesHandler,
  postVolumesHandler,
  getVolumesVolumeIdHandler,
  deleteVolumesVolumeIdHandler,
  getVolumesByNameNameHandler,
} from '../routes'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    getVolumesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/volumes',
    postVolumesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/volumes/:volumeId',
    getVolumesVolumeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/volumes/:volumeId',
    deleteVolumesVolumeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/volumes/by-name/:name',
    getVolumesByNameNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

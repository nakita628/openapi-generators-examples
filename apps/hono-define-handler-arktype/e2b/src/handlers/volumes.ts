import { Hono } from 'hono'
import {
  getVolumesHandler,
  postVolumesHandler,
  getVolumesVolumeIDHandler,
  deleteVolumesVolumeIDHandler,
} from '../routes'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    getVolumesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/volumes',
    postVolumesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/volumes/:volumeID',
    getVolumesVolumeIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/volumes/:volumeID',
    deleteVolumesVolumeIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

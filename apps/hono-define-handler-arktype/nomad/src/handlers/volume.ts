import { Hono } from 'hono'
import {
  getVolumeCsiVolumeIdHandler,
  postVolumeCsiVolumeIdHandler,
  deleteVolumeCsiVolumeIdHandler,
  postVolumeCsiVolumeIdActionHandler,
  deleteVolumeCsiVolumeIdActionHandler,
} from '../routes'

export const volumeHandler = new Hono()
  .get(
    '/volume/csi/:volumeId',
    getVolumeCsiVolumeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/volume/csi/:volumeId',
    postVolumeCsiVolumeIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/volume/csi/:volumeId',
    deleteVolumeCsiVolumeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/volume/csi/:volumeId/:action',
    postVolumeCsiVolumeIdActionHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/volume/csi/:volumeId/:action',
    deleteVolumeCsiVolumeIdActionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )

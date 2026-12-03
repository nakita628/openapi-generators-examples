import { Hono } from 'hono'
import {
  getDevicePinnersDevicePinnerIdHandler,
  deleteDevicePinnersDevicePinnerIdHandler,
} from '../routes'

export const devicePinnersHandler = new Hono()
  .get(
    '/device_pinners/:device_pinner_id',
    getDevicePinnersDevicePinnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    deleteDevicePinnersDevicePinnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

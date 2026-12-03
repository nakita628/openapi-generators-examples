import { Hono } from 'hono'
import {
  getMbusApiHandler,
  postMbusGetDeviceBaudrateAddressHandler,
  postMbusGetMultiDeviceBaudrateAddressMaxframesHandler,
  getMbusHatHandler,
  postMbusHatOffHandler,
  postMbusHatOnHandler,
  postMbusScanDeviceBaudrateHandler,
} from '../routes'

export const mbusHandler = new Hono()
  .get(
    '/mbus/api',
    getMbusApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mbus/get/:device/:baudrate/:address',
    postMbusGetDeviceBaudrateAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mbus/getMulti/:device/:baudrate/:address/:maxframes',
    postMbusGetMultiDeviceBaudrateAddressMaxframesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mbus/hat',
    getMbusHatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mbus/hat/off',
    postMbusHatOffHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mbus/hat/on',
    postMbusHatOnHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mbus/scan/:device/:baudrate',
    postMbusScanDeviceBaudrateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

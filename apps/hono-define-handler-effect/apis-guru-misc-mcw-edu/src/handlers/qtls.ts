import { Hono } from 'hono'
import {
  getQtlsMappedChrStartStopMapKeyHandler,
  getQtlsChrStartStopMapKeyHandler,
  getQtlsRgdIdHandler,
} from '../routes'

export const qtlsHandler = new Hono()
  .get(
    '/qtls/mapped/:chr/:start/:stop/:mapKey',
    getQtlsMappedChrStartStopMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/qtls/:chr/:start/:stop/:mapKey',
    getQtlsChrStartStopMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/qtls/:rgdId',
    getQtlsRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

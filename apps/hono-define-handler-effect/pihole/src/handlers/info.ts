import { Hono } from 'hono'
import {
  getInfoClientHandler,
  getInfoSystemHandler,
  getInfoDatabaseHandler,
  getInfoFtlHandler,
  getInfoHostHandler,
  getInfoSensorsHandler,
  getInfoVersionHandler,
  getInfoMessagesHandler,
  deleteInfoMessagesMessageIdHandler,
  getInfoMessagesCountHandler,
  getInfoMetricsHandler,
  getInfoLoginHandler,
} from '../routes'

export const infoHandler = new Hono()
  .get(
    '/info/client',
    getInfoClientHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/system',
    getInfoSystemHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/database',
    getInfoDatabaseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/ftl',
    getInfoFtlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/host',
    getInfoHostHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/sensors',
    getInfoSensorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/version',
    getInfoVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/messages',
    getInfoMessagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/info/messages/:message_id',
    deleteInfoMessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/messages/count',
    getInfoMessagesCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/metrics',
    getInfoMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/login',
    getInfoLoginHandler(async (c) => { throw new Error('Not implemented') }),
  )

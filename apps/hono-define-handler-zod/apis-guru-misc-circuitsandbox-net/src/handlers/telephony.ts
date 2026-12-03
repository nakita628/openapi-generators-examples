import { Hono } from 'hono'
import {
  getTelephonyDeviceInfosHandler,
  getTelephonyTelephonyConversationIdHandler,
  getTelephonyTelephonyConversationIdJournalHandler,
} from '../routes'

export const telephonyHandler = new Hono()
  .get(
    '/telephony/deviceInfos',
    getTelephonyDeviceInfosHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/telephony/telephonyConversationId',
    getTelephonyTelephonyConversationIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/telephony/:telephonyConversationId/journal',
    getTelephonyTelephonyConversationIdJournalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getActionRestoreAddressToClassicHandler,
  postActionRestoreAddressToClassicHandler,
} from '../routes'

export const actionRestoreAddressToClassicHandler = new Hono()
  .get(
    '/#Action=RestoreAddressToClassic',
    getActionRestoreAddressToClassicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreAddressToClassic',
    postActionRestoreAddressToClassicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

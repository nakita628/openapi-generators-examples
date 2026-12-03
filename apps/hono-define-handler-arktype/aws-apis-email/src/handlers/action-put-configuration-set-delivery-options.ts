import { Hono } from 'hono'
import {
  getActionPutConfigurationSetDeliveryOptionsHandler,
  postActionPutConfigurationSetDeliveryOptionsHandler,
} from '../routes'

export const actionPutConfigurationSetDeliveryOptionsHandler = new Hono()
  .get(
    '/#Action=PutConfigurationSetDeliveryOptions',
    getActionPutConfigurationSetDeliveryOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutConfigurationSetDeliveryOptions',
    postActionPutConfigurationSetDeliveryOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

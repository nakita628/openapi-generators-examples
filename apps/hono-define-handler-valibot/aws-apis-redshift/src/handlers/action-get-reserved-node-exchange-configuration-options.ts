import { Hono } from 'hono'
import {
  getActionGetReservedNodeExchangeConfigurationOptionsHandler,
  postActionGetReservedNodeExchangeConfigurationOptionsHandler,
} from '../routes'

export const actionGetReservedNodeExchangeConfigurationOptionsHandler = new Hono()
  .get(
    '/#Action=GetReservedNodeExchangeConfigurationOptions',
    getActionGetReservedNodeExchangeConfigurationOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetReservedNodeExchangeConfigurationOptions',
    postActionGetReservedNodeExchangeConfigurationOptionsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )

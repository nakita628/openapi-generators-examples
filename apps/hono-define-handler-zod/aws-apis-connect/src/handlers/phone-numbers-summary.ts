import { Hono } from 'hono'
import { getPhoneNumbersSummaryInstanceIdHandler } from '../routes'

export const phoneNumbersSummaryHandler = new Hono().get(
  '/phone-numbers-summary/:InstanceId',
  getPhoneNumbersSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)

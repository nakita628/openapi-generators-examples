import { Hono } from 'hono'
import { postEmergencyCallingAddressHandler } from '../routes'

export const emergencyCallingHandler = new Hono().post(
  '/emergency-calling/address',
  postEmergencyCallingAddressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { getKycHandler } from '../routes'

export const kycHandler = new Hono().get(
  '/kyc',
  getKycHandler(async (c) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { putClaimsClaimCodeHandler } from '../routes'

export const claimsHandler = new Hono().put(
  '/claims/:claimCode',
  putClaimsClaimCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)

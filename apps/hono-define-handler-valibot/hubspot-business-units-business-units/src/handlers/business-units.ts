import { Hono } from 'hono'
import { getBusinessUnitsPublic202609BusinessUnitsUserUserIdHandler } from '../routes'

export const businessUnitsHandler = new Hono().get(
  '/business-units/public/2026-09/business-units/user/:userId',
  getBusinessUnitsPublic202609BusinessUnitsUserUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)

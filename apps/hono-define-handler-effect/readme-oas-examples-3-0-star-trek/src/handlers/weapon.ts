import { Hono } from 'hono'
import { getWeaponHandler, getWeaponSearchHandler, postWeaponSearchHandler } from '../routes'

export const weaponHandler = new Hono()
  .get(
    '/weapon',
    getWeaponHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/weapon/search',
    getWeaponSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/weapon/search',
    postWeaponSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { patchPetsHandler } from '../routes'

export const petsHandler = new Hono().patch(
  '/pets',
  patchPetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

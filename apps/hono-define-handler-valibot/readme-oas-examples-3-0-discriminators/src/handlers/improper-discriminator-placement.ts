import { Hono } from 'hono'
import { patchImproperDiscriminatorPlacementHandler } from '../routes'

export const improperDiscriminatorPlacementHandler = new Hono().patch(
  '/improper-discriminator-placement',
  patchImproperDiscriminatorPlacementHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { patchRedoclyFlavoredDiscriminatorHandler } from '../routes'

export const redoclyFlavoredDiscriminatorHandler = new Hono().patch(
  '/redocly-flavored-discriminator',
  patchRedoclyFlavoredDiscriminatorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { patchEmbeddedDiscriminatorHandler } from '../routes'

export const embeddedDiscriminatorHandler = new Hono().patch(
  '/embedded-discriminator',
  patchEmbeddedDiscriminatorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

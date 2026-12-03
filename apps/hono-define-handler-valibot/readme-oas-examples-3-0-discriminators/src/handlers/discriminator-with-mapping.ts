import { Hono } from 'hono'
import { patchDiscriminatorWithMappingHandler } from '../routes'

export const discriminatorWithMappingHandler = new Hono().patch(
  '/discriminator-with-mapping',
  patchDiscriminatorWithMappingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

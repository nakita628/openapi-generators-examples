import { Hono } from 'hono'
import { patchDiscriminatorWithNoMappingHandler } from '../routes'

export const discriminatorWithNoMappingHandler = new Hono().patch(
  '/discriminator-with-no-mapping',
  patchDiscriminatorWithNoMappingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

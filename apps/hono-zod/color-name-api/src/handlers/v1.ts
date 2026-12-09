import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PossibleListsSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/docs/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/',
    sValidator(
      'query',
      z.object({
        list: PossibleListsSchema.exactOptional(),
        values: z.string().exactOptional(),
        noduplicates: z.stringbool().exactOptional(),
        goodnamesonly: z.stringbool().exactOptional(),
        description: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-referrer': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/names/',
    sValidator(
      'query',
      z.object({
        name: z.string().min(3).exactOptional(),
        list: PossibleListsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/lists/',
    sValidator('query', z.object({ list: PossibleListsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/swatch/',
    sValidator(
      'query',
      z.object({
        color: z.string().regex(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

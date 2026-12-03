import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const refreshHandler = new Hono().post(
  '/refresh',
  sValidator(
    'json',
    z
      .strictObject({
        authorizationToken: z.string().exactOptional(),
        entityRef: z
          .string()
          .meta({ description: 'The reference to a single entity that should be refreshed' }),
      })
      .meta({ description: 'Options for requesting a refresh of entities in the catalog.' }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const extensionsHandler = new Hono()
  .get('/extensions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/extensions/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        meta: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether or not the extension is enabled.', examples: [true] })
              .exactOptional(),
          })
          .meta({
            description:
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:bundle/:name',
    sValidator('param', z.object({ bundle: z.string(), name: z.string() })),
    sValidator(
      'json',
      z.object({
        meta: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether or not the extension is enabled.', examples: [true] })
              .exactOptional(),
          })
          .meta({
            description:
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

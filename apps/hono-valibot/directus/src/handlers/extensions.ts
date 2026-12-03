import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const extensionsHandler = new Hono()
  .get('/extensions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/extensions/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          meta: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the extension is enabled.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:bundle/:name',
    sValidator('param', v.object({ bundle: v.string(), name: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          meta: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the extension is enabled.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

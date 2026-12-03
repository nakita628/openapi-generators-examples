import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const extensionsHandler = new Hono()
  .get('/extensions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/extensions/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        'meta?': type({
          'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
        }).describe(
          'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:bundle/:name',
    sValidator('param', type({ bundle: 'string', name: 'string' })),
    sValidator(
      'json',
      type({
        'meta?': type({
          'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
        }).describe(
          'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

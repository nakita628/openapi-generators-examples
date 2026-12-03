import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const versionsHandler = new Hono()
  .post(
    '/versions/publish/anon',
    sValidator('json', type({ 'specData?': type(type({})).or('string'), 'url?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/versions/:versionId/export/:format',
    sValidator(
      'param',
      type({
        versionId: 'string',
        format:
          "'oas.json' | 'oas.yaml' | 'raml08.yaml' | 'raml10.yaml' | 'stoplight.json' | 'stoplight.yaml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/import',
    sValidator('param', type({ versionId: 'string' })),
    sValidator(
      'json',
      type({
        'options?': type({
          'removeExtraEndpoints?': type('boolean').describe('Default: false.'),
          'removeExtraSchemas?': type('boolean').describe('Default: false.'),
          'removeExtraTextSections?': type('boolean').describe('Default: false.'),
          'removeExtraTraits?': type('boolean').describe('Default: false.'),
        }),
        'specData?': type(type({})).or('string'),
        'url?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/versions/:versionId/publish',
    sValidator('param', type({ versionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/unpublish',
    sValidator('param', type({ versionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

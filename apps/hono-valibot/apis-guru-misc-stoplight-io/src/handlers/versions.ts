import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const versionsHandler = new Hono()
  .post(
    '/versions/publish/anon',
    sValidator(
      'json',
      v.partial(v.object({ specData: v.union([v.object({}), v.string()]), url: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/versions/:versionId/export/:format',
    sValidator(
      'param',
      v.object({
        versionId: v.optional(v.string(), ''),
        format: v.optional(
          v.picklist([
            'oas.json',
            'oas.yaml',
            'raml08.yaml',
            'raml10.yaml',
            'stoplight.json',
            'stoplight.yaml',
          ]),
          'oas.json',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/import',
    sValidator('param', v.object({ versionId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            options: v.partial(
              v.object({
                removeExtraEndpoints: v.pipe(v.boolean(), v.description('Default: false.')),
                removeExtraSchemas: v.pipe(v.boolean(), v.description('Default: false.')),
                removeExtraTextSections: v.pipe(v.boolean(), v.description('Default: false.')),
                removeExtraTraits: v.pipe(v.boolean(), v.description('Default: false.')),
              }),
            ),
            specData: v.union([v.object({}), v.string()]),
            url: v.string(),
          }),
        ),
        v.metadata({
          examples: [
            {
              options: { removeExtraEndpoints: true, removeExtraModels: true },
              url: 'http://petstore.swagger.io/v2/swagger.json',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/versions/:versionId/publish',
    sValidator('param', v.object({ versionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/unpublish',
    sValidator('param', v.object({ versionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

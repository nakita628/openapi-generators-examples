import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const versionsHandler = new Hono()
  .post(
    '/versions/publish/anon',
    sValidator(
      'json',
      z.object({
        specData: z.xor([z.object({}), z.string()]).exactOptional(),
        url: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/versions/:versionId/export/:format',
    sValidator(
      'param',
      z.object({
        versionId: z.string().default(''),
        format: z
          .enum([
            'oas.json',
            'oas.yaml',
            'raml08.yaml',
            'raml10.yaml',
            'stoplight.json',
            'stoplight.yaml',
          ])
          .default('oas.json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/import',
    sValidator('param', z.object({ versionId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          options: z
            .object({
              removeExtraEndpoints: z
                .boolean()
                .meta({ description: 'Default: false.' })
                .exactOptional(),
              removeExtraSchemas: z
                .boolean()
                .meta({ description: 'Default: false.' })
                .exactOptional(),
              removeExtraTextSections: z
                .boolean()
                .meta({ description: 'Default: false.' })
                .exactOptional(),
              removeExtraTraits: z
                .boolean()
                .meta({ description: 'Default: false.' })
                .exactOptional(),
            })
            .exactOptional(),
          specData: z.xor([z.object({}), z.string()]).exactOptional(),
          url: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              options: { removeExtraEndpoints: true, removeExtraModels: true },
              url: 'http://petstore.swagger.io/v2/swagger.json',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/versions/:versionId/publish',
    sValidator('param', z.object({ versionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/unpublish',
    sValidator('param', z.object({ versionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

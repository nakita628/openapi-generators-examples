import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const versionsHandler = new Hono()
  .post(
    '/versions/publish/anon',
    tbValidator(
      'json',
      Type.Object({
        specData: Type.Optional(Type.Union([Type.Object({}), Type.String()])),
        url: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/versions/:versionId/export/:format',
    tbValidator(
      'param',
      Type.Object({
        versionId: Type.Optional(Type.String({ default: '' })),
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('oas.json'),
              Type.Literal('oas.yaml'),
              Type.Literal('raml08.yaml'),
              Type.Literal('raml10.yaml'),
              Type.Literal('stoplight.json'),
              Type.Literal('stoplight.yaml'),
            ],
            { default: 'oas.json' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/import',
    tbValidator('param', Type.Object({ versionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          options: Type.Optional(
            Type.Object({
              removeExtraEndpoints: Type.Optional(Type.Boolean({ description: 'Default: false.' })),
              removeExtraSchemas: Type.Optional(Type.Boolean({ description: 'Default: false.' })),
              removeExtraTextSections: Type.Optional(
                Type.Boolean({ description: 'Default: false.' }),
              ),
              removeExtraTraits: Type.Optional(Type.Boolean({ description: 'Default: false.' })),
            }),
          ),
          specData: Type.Optional(Type.Union([Type.Object({}), Type.String()])),
          url: Type.Optional(Type.String()),
        },
        {
          examples: [
            {
              options: { removeExtraEndpoints: true, removeExtraModels: true },
              url: 'http://petstore.swagger.io/v2/swagger.json',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/versions/:versionId/publish',
    tbValidator('param', Type.Object({ versionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/unpublish',
    tbValidator('param', Type.Object({ versionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

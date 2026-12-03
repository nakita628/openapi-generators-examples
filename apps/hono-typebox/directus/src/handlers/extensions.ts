import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const extensionsHandler = new Hono()
  .get('/extensions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/extensions/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        meta: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not the extension is enabled.',
                  examples: [true],
                }),
              ),
            },
            {
              description:
                'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:bundle/:name',
    tbValidator('param', Type.Object({ bundle: Type.String(), name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        meta: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not the extension is enabled.',
                  examples: [true],
                }),
              ),
            },
            {
              description:
                'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

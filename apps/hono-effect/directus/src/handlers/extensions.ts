import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const extensionsHandler = new Hono()
  .get('/extensions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/extensions/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the extension is enabled.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }).annotate({
              description:
                'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:bundle/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bundle: Schema.String, name: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the extension is enabled.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }).annotate({
              description:
                'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

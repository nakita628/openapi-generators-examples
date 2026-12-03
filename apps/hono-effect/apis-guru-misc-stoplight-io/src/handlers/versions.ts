import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const versionsHandler = new Hono()
  .post(
    '/versions/publish/anon',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          specData: Schema.optionalKey(Schema.Union([Schema.Struct({}), Schema.String])),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/versions/:versionId/export/:format',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          format: Schema.Literals([
            'oas.json',
            'oas.yaml',
            'raml08.yaml',
            'raml10.yaml',
            'stoplight.json',
            'stoplight.yaml',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('oas.json'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/import',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          options: Schema.optionalKey(
            Schema.Struct({
              removeExtraEndpoints: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Default: false.' }),
              ),
              removeExtraSchemas: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Default: false.' }),
              ),
              removeExtraTextSections: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Default: false.' }),
              ),
              removeExtraTraits: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Default: false.' }),
              ),
            }),
          ),
          specData: Schema.optionalKey(Schema.Union([Schema.Struct({}), Schema.String])),
          url: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/unpublish',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

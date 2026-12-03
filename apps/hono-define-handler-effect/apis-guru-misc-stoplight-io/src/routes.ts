import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const SharedUserSchema = Schema.Struct({
  '': Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type SharedUser = Schema.Schema.Type<typeof SharedUserSchema>

export const StandarderrorSchema = Schema.Unknown

export type Standarderror = Schema.Schema.Type<typeof StandarderrorSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const TraitStandardErrors400Response = {
  content: { 'application/json': { schema: StandarderrorSchema } },
  description: '',
}
export const TraitStandardErrors401Response = {
  content: { 'application/json': { schema: StandarderrorSchema } },
  description: '',
}
export const TraitStandardErrors404Response = {
  content: { 'application/json': { schema: StandarderrorSchema } },
  description: '',
}
export const TraitStandardErrors500Response = {
  content: { 'application/json': { schema: StandarderrorSchema } },
  description: '',
}

export const postVersionsPublishAnonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      specData: Schema.optionalKey(Schema.Union([Schema.Struct({}), Schema.String])),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })),
})

export const getVersionsVersionIdExportFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const putVersionsVersionIdImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        endpointCount: Schema.Number,
        format: Schema.Literals(['RAML08', 'RAML10', 'SWAGGER', 'STOPLIGHTX']),
        projectId: Schema.String,
        schemaCount: Schema.Number,
        testCount: Schema.Number,
        textSectionCount: Schema.Number,
        traitCount: Schema.Number,
        versionId: Schema.String,
        workspaceId: Schema.String,
      }),
    }),
  ),
})

export const postVersionsVersionIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ customDomain: Schema.optionalKey(Schema.String), url: Schema.String }),
  ),
})

export const putVersionsVersionIdUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Struct({})) }),
  ),
})

import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SharedUserSchema = v.partial(v.object({ '': v.string(), username: v.string() }))

export type SharedUser = v.InferOutput<typeof SharedUserSchema>

export const StandarderrorSchema = v.any()

export type Standarderror = v.InferOutput<typeof StandarderrorSchema>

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
  json: v.partial(v.object({ specData: v.union([v.object({}), v.string()]), url: v.string() })),
  response: v.object({ url: v.string() }),
})

export const getVersionsVersionIdExportFormatHandler = defineHandler({
  param: v.object({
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
})

export const putVersionsVersionIdImportHandler = defineHandler({
  param: v.object({ versionId: v.string() }),
  json: v.pipe(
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
  response: v.object({
    data: v.object({
      endpointCount: v.number(),
      format: v.picklist(['RAML08', 'RAML10', 'SWAGGER', 'STOPLIGHTX']),
      projectId: v.string(),
      schemaCount: v.number(),
      testCount: v.number(),
      textSectionCount: v.number(),
      traitCount: v.number(),
      versionId: v.string(),
      workspaceId: v.string(),
    }),
  }),
})

export const postVersionsVersionIdPublishHandler = defineHandler({
  param: v.object({ versionId: v.string() }),
  response: v.object({ customDomain: v.optional(v.string()), url: v.string() }),
})

export const putVersionsVersionIdUnpublishHandler = defineHandler({
  param: v.object({ versionId: v.string() }),
  response: v.partial(v.object({ data: v.object({}) })),
})

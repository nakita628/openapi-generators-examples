import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SharedUserSchema = z.object({
  '': z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type SharedUser = z.infer<typeof SharedUserSchema>

export const StandarderrorSchema = z.any()

export type Standarderror = z.infer<typeof StandarderrorSchema>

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
  json: z.object({
    specData: z.xor([z.object({}), z.string()]).exactOptional(),
    url: z.string().exactOptional(),
  }),
  response: z.object({ url: z.string() }),
})

export const getVersionsVersionIdExportFormatHandler = defineHandler({
  param: z.object({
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
})

export const putVersionsVersionIdImportHandler = defineHandler({
  param: z.object({ versionId: z.string() }),
  json: z
    .object({
      options: z
        .object({
          removeExtraEndpoints: z
            .boolean()
            .meta({ description: 'Default: false.' })
            .exactOptional(),
          removeExtraSchemas: z.boolean().meta({ description: 'Default: false.' }).exactOptional(),
          removeExtraTextSections: z
            .boolean()
            .meta({ description: 'Default: false.' })
            .exactOptional(),
          removeExtraTraits: z.boolean().meta({ description: 'Default: false.' }).exactOptional(),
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
  response: z.object({
    data: z.object({
      endpointCount: z.number(),
      format: z.enum(['RAML08', 'RAML10', 'SWAGGER', 'STOPLIGHTX']),
      projectId: z.string(),
      schemaCount: z.number(),
      testCount: z.number(),
      textSectionCount: z.number(),
      traitCount: z.number(),
      versionId: z.string(),
      workspaceId: z.string(),
    }),
  }),
})

export const postVersionsVersionIdPublishHandler = defineHandler({
  param: z.object({ versionId: z.string() }),
  response: z.object({ customDomain: z.string().exactOptional(), url: z.string() }),
})

export const putVersionsVersionIdUnpublishHandler = defineHandler({
  param: z.object({ versionId: z.string() }),
  response: z.object({ data: z.object({}).exactOptional() }),
})

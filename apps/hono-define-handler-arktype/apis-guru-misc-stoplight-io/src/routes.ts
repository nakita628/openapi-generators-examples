import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SharedUserSchema = type({ '?': 'string', 'username?': 'string' })

export type SharedUser = typeof SharedUserSchema.infer

export const StandarderrorSchema = type('unknown')

export type Standarderror = typeof StandarderrorSchema.infer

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
  json: {
    '~standard': type({ 'specData?': type(type({})).or('string'), 'url?': 'string' })['~standard'],
  },
  response: { '~standard': type({ url: 'string' })['~standard'] },
})

export const getVersionsVersionIdExportFormatHandler = defineHandler({
  param: {
    '~standard': type({
      versionId: 'string',
      format:
        "'oas.json' | 'oas.yaml' | 'raml08.yaml' | 'raml10.yaml' | 'stoplight.json' | 'stoplight.yaml'",
    })['~standard'],
  },
})

export const putVersionsVersionIdImportHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'options?': type({
        'removeExtraEndpoints?': type('boolean').describe('Default: false.'),
        'removeExtraSchemas?': type('boolean').describe('Default: false.'),
        'removeExtraTextSections?': type('boolean').describe('Default: false.'),
        'removeExtraTraits?': type('boolean').describe('Default: false.'),
      }),
      'specData?': type(type({})).or('string'),
      'url?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        endpointCount: 'number',
        format: "'RAML08' | 'RAML10' | 'SWAGGER' | 'STOPLIGHTX'",
        projectId: 'string',
        schemaCount: 'number',
        testCount: 'number',
        textSectionCount: 'number',
        traitCount: 'number',
        versionId: 'string',
        workspaceId: 'string',
      }),
    })['~standard'],
  },
})

export const postVersionsVersionIdPublishHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string' })['~standard'] },
  response: { '~standard': type({ 'customDomain?': 'string', url: 'string' })['~standard'] },
})

export const putVersionsVersionIdUnpublishHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': type({}) })['~standard'] },
})

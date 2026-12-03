import { t, type UnwrapSchema } from 'elysia'

export const CmsModel = {
  getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusGetAsyncStatusParams: t.Object({
    taskId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  getCmsSourceCode202609EnvironmentContentPathDownloadParams: t.Object({
    environment: t.String({ example: null }),
    path: t.String({ pattern: '.+', example: null }),
  }),
  putCmsSourceCode202609EnvironmentContentPathCreateOrUpdateParams: t.Object({
    environment: t.String({ example: null }),
    path: t.String({ pattern: '.+', example: null }),
  }),
  putCmsSourceCode202609EnvironmentContentPathCreateOrUpdateBody: t.Form(
    { file: t.Optional(t.File({ example: null })) },
    { example: null },
  ),
  postCmsSourceCode202609EnvironmentContentPathCreateParams: t.Object({
    environment: t.String({ example: null }),
    path: t.String({ pattern: '.+', example: null }),
  }),
  postCmsSourceCode202609EnvironmentContentPathCreateBody: t.Form(
    { file: t.Optional(t.File({ example: null })) },
    { example: null },
  ),
  deleteCmsSourceCode202609EnvironmentContentPathArchiveParams: t.Object({
    environment: t.String({ example: null }),
    path: t.String({ pattern: '.+', example: null }),
  }),
  getCmsSourceCode202609EnvironmentMetadataPathGetParams: t.Object({
    environment: t.String({ example: null }),
    path: t.String({ pattern: '.+', example: null }),
  }),
  getCmsSourceCode202609EnvironmentMetadataPathGetQuery: t.Object({
    properties: t.Optional(t.String({ example: null })),
  }),
  postCmsSourceCode202609EnvironmentValidatePathDoValidateParams: t.Object({
    environment: t.String({ pattern: '.+', example: null }),
    path: t.String({ pattern: '.+', example: null }),
  }),
  postCmsSourceCode202609EnvironmentValidatePathDoValidateBody: t.Form(
    { file: t.Optional(t.File({ example: null })) },
    { example: null },
  ),
} as const

export type CmsModel = { [k in keyof typeof CmsModel]: UnwrapSchema<(typeof CmsModel)[k]> }

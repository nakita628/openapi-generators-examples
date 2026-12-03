import { t, type UnwrapSchema } from 'elysia'

export const VersionsModel = {
  POSTVersionsPublishAnonBody: t.Object({
    specData: t.Optional(t.Union([t.Object({}), t.String()])),
    url: t.Optional(t.String()),
  }),
  POSTVersionsPublishAnonResponse200: t.Object({ url: t.String() }),
  GETVersionsVersionIdExportFormatParams: t.Object({
    versionId: t.String({ default: '' }),
    format: t.UnionEnum(
      ['oas.json', 'oas.yaml', 'raml08.yaml', 'raml10.yaml', 'stoplight.json', 'stoplight.yaml'],
      { default: 'oas.json' },
    ),
  }),
  PUTVersionsVersionIdImportParams: t.Object({ versionId: t.String() }),
  PUTVersionsVersionIdImportBody: t.Object(
    {
      options: t.Optional(
        t.Object({
          removeExtraEndpoints: t.Optional(
            t.Boolean({ description: 'Default: false.', default: '' }),
          ),
          removeExtraSchemas: t.Optional(
            t.Boolean({ description: 'Default: false.', default: '' }),
          ),
          removeExtraTextSections: t.Optional(
            t.Boolean({ description: 'Default: false.', default: '' }),
          ),
          removeExtraTraits: t.Optional(t.Boolean({ description: 'Default: false.', default: '' })),
        }),
      ),
      specData: t.Optional(t.Union([t.Object({}), t.String()])),
      url: t.Optional(t.String()),
    },
    {
      example: {
        options: { removeExtraEndpoints: true, removeExtraModels: true },
        url: 'http://petstore.swagger.io/v2/swagger.json',
      },
    },
  ),
  PUTVersionsVersionIdImportResponse200: t.Object({
    data: t.Object({
      endpointCount: t.Number(),
      format: t.UnionEnum(['RAML08', 'RAML10', 'SWAGGER', 'STOPLIGHTX'], { default: undefined }),
      projectId: t.String(),
      schemaCount: t.Number(),
      testCount: t.Number(),
      textSectionCount: t.Number(),
      traitCount: t.Number(),
      versionId: t.String(),
      workspaceId: t.String(),
    }),
  }),
  POSTVersionsVersionIdPublishParams: t.Object({ versionId: t.String() }),
  POSTVersionsVersionIdPublishResponse200: t.Object({
    customDomain: t.Optional(t.String()),
    url: t.String(),
  }),
  PUTVersionsVersionIdUnpublishParams: t.Object({ versionId: t.String() }),
  PUTVersionsVersionIdUnpublishResponse200: t.Object({ data: t.Optional(t.Object({})) }),
} as const

export type VersionsModel = {
  [k in keyof typeof VersionsModel]: UnwrapSchema<(typeof VersionsModel)[k]>
}

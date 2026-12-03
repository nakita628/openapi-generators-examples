import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApis: t.procedure
    .input(
      type({
        'workspace?': 'string',
        'since?': 'string',
        'until?': 'string',
        'createdBy?': 'string',
        'updatedBy?': 'string',
        'isPublic?': 'string',
        'name?': 'string',
        'summary?': 'string',
        'description?': 'string',
        'sort?': 'string',
        'direction?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApis: t.procedure
    .input(
      type({
        'workspace?': 'string',
        'api?': type({ 'description?': 'string', 'name?': 'string', 'summary?': 'string' }),
      }),
    )
    .output(
      type({
        'api?': type({
          'createdAt?': 'string',
          'createdBy?': 'string',
          'description?': 'string',
          'id?': 'string',
          'name?': 'string',
          'summary?': 'string',
          'updatedAt?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiId: t.procedure
    .input(type({ apiId: 'string' }))
    .output(
      type({
        'api?': type({
          'createdAt?': 'string',
          'createdBy?': 'string',
          'description?': 'string',
          'id?': 'string',
          'name?': 'string',
          'summary?': 'string',
          'updatedAt?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiId: t.procedure
    .input(type({ apiId: 'string', 'api?': type({ 'description?': 'string', 'name?': 'string' }) }))
    .output(
      type({
        'api?': type({
          'createdAt?': 'string',
          'createdBy?': 'string',
          'description?': 'string',
          'id?': 'string',
          'name?': 'string',
          'summary?': 'string',
          'updatedAt?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiId: t.procedure
    .input(type({ apiId: 'string' }))
    .output(type({ 'api?': type({ 'id?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersions: t.procedure
    .input(type({ apiId: 'string' }))
    .output(
      type({
        'versions?': type(
          type({
            'createdAt?': 'string',
            'createdBy?': 'string',
            'description?': 'string',
            'id?': 'string',
            'name?': 'string',
            'summary?': 'string',
            'updatedAt?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersions: t.procedure
    .input(
      type({
        apiId: 'string',
        'version?': type({
          'name?': 'string',
          'source?': type({
            'id?': 'string',
            'relations?': type({
              'documentation?': 'boolean',
              'mock?': 'boolean',
              'monitor?': 'boolean',
            }),
            'schema?': 'boolean',
          }),
        }),
      }),
    )
    .output(type({ 'version?': type({ 'api?': 'string', 'id?': 'string', 'name?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionId: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string' }))
    .output(
      type({
        'version?': type({
          'api?': 'string',
          'createdAt?': 'string',
          'createdBy?': 'string',
          'id?': 'string',
          'name?': 'string',
          'schema?': 'string[]',
          'updatedAt?': 'string',
          'updatedBy?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionId: t.procedure
    .input(
      type({ apiId: 'string', apiVersionId: 'string', 'version?': type({ 'name?': 'string' }) }),
    )
    .output(
      type({
        'version?': type({
          'api?': 'string',
          'createdAt?': 'string',
          'createdBy?': 'string',
          'id?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
          'updatedBy?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiIdVersionsApiVersionId: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string' }))
    .output(type({ 'version?': type({ 'id?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdContracttest: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string' }))
    .output(
      type({
        'contracttest?': type(
          type({
            'collectionId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'updatedAt?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdDocumentation: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string' }))
    .output(
      type({
        'documentation?': type(
          type({
            'collectionId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'updatedAt?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdEnvironment: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string' }))
    .output(
      type({
        'environment?': type(
          type({ 'id?': 'string', 'name?': 'string', 'updatedAt?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdIntegrationtest: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string' }))
    .output(
      type({
        'integrationtest?': type(
          type({
            'collectionId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'updatedAt?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdMonitor: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string' }))
    .output(
      type({
        'monitor?': type(
          type({
            'id?': 'string',
            'monitorId?': 'string',
            'name?': 'string',
            'updatedAt?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdRelations: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string' }))
    .output(
      type({
        'relations?': type({
          'contracttest?': type({
            '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2?': type({
              'id?': 'string',
              'name?': 'string',
              'updatedAt?': 'string',
            }),
          }),
          'integrationtest?': type({
            '521b0486-ab91-4d3a-9189-43c9380a0533?': type({
              'id?': 'string',
              'name?': 'string',
              'updatedAt?': 'string',
            }),
            'a236b715-e682-460b-97b6-c1db24f7612e?': type({
              'id?': 'string',
              'name?': 'string',
              'updatedAt?': 'string',
            }),
          }),
          'mock?': type({
            '4ccd755f-2c80-481b-a262-49b55e12f5e1?': type({
              'id?': 'string',
              'name?': 'string',
              'updatedAt?': 'string',
              'url?': 'string',
            }),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdRelations: t.procedure
    .input(
      type({
        apiId: 'string',
        apiVersionId: 'string',
        'contracttest?': 'string[]',
        'documentation?': 'string[]',
        'mock?': 'string[]',
        'testsuite?': 'string[]',
      }),
    )
    .output(
      type({ 'contracttest?': 'string[]', 'documentation?': 'string[]', 'testsuite?': 'string[]' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdSchemas: t.procedure
    .input(
      type({
        apiId: 'string',
        apiVersionId: 'string',
        'schema?': type({ 'language?': 'string', 'schema?': 'string', 'type?': 'string' }),
      }),
    )
    .output(
      type({
        'schema?': type({
          'apiVersion?': 'string',
          'createdAt?': 'string',
          'createdBy?': 'string',
          'id?': 'string',
          'language?': 'string',
          'type?': 'string',
          'updateBy?': 'string',
          'updatedAt?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdSchemasSchemaId: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string', schemaId: 'string' }))
    .output(
      type({
        'schema?': type({
          'apiVersion?': 'string',
          'createdAt?': 'string',
          'createdBy?': 'string',
          'id?': 'string',
          'language?': 'string',
          'type?': 'string',
          'updateBy?': 'string',
          'updatedAt?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionIdSchemasSchemaId: t.procedure
    .input(
      type({
        apiId: 'string',
        apiVersionId: 'string',
        schemaId: 'string',
        'schema?': type({ 'language?': 'string', 'schema?': 'string', 'type?': 'string' }),
      }),
    )
    .output(
      type({
        'schema?': type({
          'apiVersion?': 'string',
          'createdAt?': 'string',
          'createdBy?': 'string',
          'id?': 'string',
          'language?': 'string',
          'type?': 'string',
          'updateBy?': 'string',
          'updatedAt?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections: t.procedure
    .input(
      type({
        apiId: 'string',
        apiVersionId: 'string',
        schemaId: 'string',
        'workspace?': 'string',
        'name?': 'string',
        'relations?': type(type({ 'type?': 'string' })).array(),
      }),
    )
    .output(
      type({
        'collection?': type({ 'id?': 'string', 'uid?': 'string' }),
        'relations?': type(type({ 'id?': 'string', 'type?': 'string' })).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiIdVersionsApiVersionIdTestsuite: t.procedure
    .input(type({ apiId: 'string', apiVersionId: 'string' }))
    .output(
      type({
        'testsuite?': type(
          type({
            'collectionId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'updatedAt?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema: t.procedure
    .input(
      type({ apiId: 'string', apiVersionId: 'string', entityType: 'string', entityId: 'string' }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

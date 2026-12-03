import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getApisHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApisHandler = defineHandler({
  query: { '~standard': type({ 'workspace?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'api?': type({ 'description?': 'string', 'name?': 'string', 'summary?': 'string' }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'api?': type({
        'createdAt?': 'string',
        'createdBy?': 'string',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
        'summary?': 'string',
        'updatedAt?': 'string',
      }),
    })['~standard'],
  },
})

export const getApisApiIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'api?': type({
        'createdAt?': 'string',
        'createdBy?': 'string',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
        'summary?': 'string',
        'updatedAt?': 'string',
      }),
    })['~standard'],
  },
})

export const putApisApiIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'api?': type({ 'description?': 'string', 'name?': 'string' }) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'api?': type({
        'createdAt?': 'string',
        'createdBy?': 'string',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
        'summary?': 'string',
        'updatedAt?': 'string',
      }),
    })['~standard'],
  },
})

export const deleteApisApiIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  response: { '~standard': type({ 'api?': type({ 'id?': 'string' }) })['~standard'] },
})

export const getApisApiIdVersionsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApisApiIdVersionsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      'version?': type({ 'api?': 'string', 'id?': 'string', 'name?': 'string' }),
    })['~standard'],
  },
})

export const getApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  json: { '~standard': type({ 'version?': type({ 'name?': 'string' }) })['~standard'] },
  response: {
    '~standard': type({
      'version?': type({
        'api?': 'string',
        'createdAt?': 'string',
        'createdBy?': 'string',
        'id?': 'string',
        'name?': 'string',
        'updatedAt?': 'string',
        'updatedBy?': 'string',
      }),
    })['~standard'],
  },
})

export const deleteApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  response: { '~standard': type({ 'version?': type({ 'id?': 'string' }) })['~standard'] },
})

export const getApisApiIdVersionsApiVersionIdContracttestHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'contracttest?': type(
        type({
          'collectionId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getApisApiIdVersionsApiVersionIdDocumentationHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'documentation?': type(
        type({
          'collectionId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getApisApiIdVersionsApiVersionIdEnvironmentHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'environment?': type(
        type({ 'id?': 'string', 'name?': 'string', 'updatedAt?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const getApisApiIdVersionsApiVersionIdIntegrationtestHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'integrationtest?': type(
        type({
          'collectionId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getApisApiIdVersionsApiVersionIdMonitorHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'monitor?': type(
        type({
          'id?': 'string',
          'monitorId?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getApisApiIdVersionsApiVersionIdRelationsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApisApiIdVersionsApiVersionIdRelationsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'contracttest?': 'string[]',
      'documentation?': 'string[]',
      'mock?': 'string[]',
      'testsuite?': 'string[]',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'contracttest?': 'string[]',
      'documentation?': 'string[]',
      'testsuite?': 'string[]',
    })['~standard'],
  },
})

export const postApisApiIdVersionsApiVersionIdSchemasHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'schema?': type({ 'language?': 'string', 'schema?': 'string', 'type?': 'string' }),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler = defineHandler({
  param: {
    '~standard': type({ apiId: 'string', apiVersionId: 'string', schemaId: 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler = defineHandler({
  param: {
    '~standard': type({ apiId: 'string', apiVersionId: 'string', schemaId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'schema?': type({ 'language?': 'string', 'schema?': 'string', 'type?': 'string' }),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsHandler = defineHandler({
  param: {
    '~standard': type({ apiId: 'string', apiVersionId: 'string', schemaId: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'workspace?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': 'string',
      'relations?': type(type({ 'type?': 'string' })).array(),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'collection?': type({ 'id?': 'string', 'uid?': 'string' }),
      'relations?': type(type({ 'id?': 'string', 'type?': 'string' })).array(),
    })['~standard'],
  },
})

export const getApisApiIdVersionsApiVersionIdTestsuiteHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', apiVersionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'testsuite?': type(
        type({
          'collectionId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'updatedAt?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaHandler =
  defineHandler({
    param: {
      '~standard': type({
        apiId: 'string',
        apiVersionId: 'string',
        entityType: 'string',
        entityId: 'string',
      })['~standard'],
    },
    response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
  })

export const getCollectionsHandler = defineHandler({
  response: {
    '~standard': type({
      'collections?': type(
        type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const postCollectionsHandler = defineHandler({
  json: {
    '~standard': type({
      'collection?': type({
        'info?': type({ 'description?': 'string', 'name?': 'string', 'schema?': 'string' }),
        'item?': type(
          type({
            'item?': type(
              type({
                'name?': 'string',
                'request?': type({
                  'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                  'description?': 'string',
                  'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                  'method?': 'string',
                  'url?': 'string',
                }),
              }),
            ).array(),
            'name?': 'string',
          }),
        ).array(),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'collection?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
    })['~standard'],
  },
})

export const postCollectionsForkCollectionUidHandler = defineHandler({
  param: { '~standard': type({ collection_uid: 'string' })['~standard'] },
  query: { '~standard': type({ 'workspace?': 'string' })['~standard'] },
  json: { '~standard': type({ 'name?': 'string' })['~standard'] },
})

export const postCollectionsMergeHandler = defineHandler({
  json: {
    '~standard': type({ 'destination?': 'string', 'source?': 'string', 'strategy?': 'string' })[
      '~standard'
    ],
  },
})

export const getCollectionsCollectionUidHandler = defineHandler({
  param: { '~standard': type({ collection_uid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'collection?': type({
        'info?': type({
          '_postman_id?': 'string',
          'description?': 'string',
          'name?': 'string',
          'schema?': 'string',
        }),
        'item?': type(
          type({
            'event?': type(
              type({
                'listen?': 'string',
                'script?': type({ 'exec?': 'string', 'type?': 'string' }),
              }),
            ).array(),
            'id?': 'string',
            'name?': 'string',
            'request?': type({
              'body?': type({ 'formdata?': 'unknown[]', 'mode?': 'string' }),
              'description?': 'string',
              'header?': type(
                type({ 'description?': 'string', 'key?': 'string', 'value?': 'string' }),
              ).array(),
              'method?': 'string',
              'url?': 'string',
            }),
            'response?': 'unknown[]',
          }),
        ).array(),
        'variables?': 'unknown[]',
      }),
    })['~standard'],
  },
})

export const putCollectionsCollectionUidHandler = defineHandler({
  param: { '~standard': type({ collection_uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'collection?': type({
        'info?': type({
          '_postman_id?': 'string',
          'description?': 'string',
          'name?': 'string',
          'schema?': 'string',
        }),
        'item?': type(
          type({
            'item?': type(
              type({
                'name?': 'string',
                'request?': type({
                  'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                  'description?': 'string',
                  'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                  'method?': 'string',
                  'url?': 'string',
                }),
              }),
            ).array(),
            'name?': 'string',
          }),
        ).array(),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'collection?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
    })['~standard'],
  },
})

export const deleteCollectionsCollectionUidHandler = defineHandler({
  param: { '~standard': type({ collection_uid: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'collection?': type({ 'id?': 'string', 'uid?': 'string' }) })['~standard'],
  },
})

export const getEnvironmentsHandler = defineHandler({
  response: {
    '~standard': type({
      'environments?': type(
        type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const postEnvironmentsHandler = defineHandler({
  json: {
    '~standard': type({
      'environment?': type({
        'name?': 'string',
        'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'environment?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
    })['~standard'],
  },
})

export const getEnvironmentsEnvironmentUidHandler = defineHandler({
  param: { '~standard': type({ environment_uid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'environment?': type({
        'id?': 'string',
        'name?': 'string',
        'values?': type(
          type({
            'enabled?': 'boolean',
            'hovered?': 'boolean',
            'key?': 'string',
            'type?': 'string',
            'value?': 'string',
          }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const putEnvironmentsEnvironmentUidHandler = defineHandler({
  param: { '~standard': type({ environment_uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'environment?': type({
        'name?': 'string',
        'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'environment?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
    })['~standard'],
  },
})

export const deleteEnvironmentsEnvironmentUidHandler = defineHandler({
  param: { '~standard': type({ environment_uid: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'environment?': type({ 'id?': 'string', 'uid?': 'string' }) })['~standard'],
  },
})

export const postImportExportedHandler = defineHandler({
  response: {
    '~standard': type({
      'collections?': type(type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' })).array(),
    })['~standard'],
  },
})

export const postImportOpenapiHandler = defineHandler({
  json: {
    '~standard': type({
      'input?': type({
        'info?': type({
          'license?': type({ 'name?': 'string' }),
          'title?': 'string',
          'version?': 'string',
        }),
        'openapi?': 'string',
        'paths?': type({
          '/pets?': type({
            'get?': type({
              'operationId?': 'string',
              'parameters?': type(
                type({
                  'description?': 'string',
                  'in?': 'string',
                  'name?': 'string',
                  'required?': 'boolean',
                  'schema?': type({ 'format?': 'string', 'type?': 'string' }),
                }),
              ).array(),
              'responses?': type({
                'default?': type({
                  'content?': type({
                    'application/json?': type({
                      'schema?': type({
                        'properties?': type({
                          'code?': type({ 'format?': 'string', 'type?': 'string' }),
                          'message?': type({ 'type?': 'string' }),
                        }),
                        'required?': 'string[]',
                      }),
                    }),
                  }),
                  'description?': 'string',
                }),
              }),
              'summary?': 'string',
            }),
          }),
        }),
        'servers?': type(type({ 'url?': 'string' })).array(),
      }),
      'type?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'collections?': type(type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' })).array(),
    })['~standard'],
  },
})

export const getMeHandler = defineHandler({
  response: {
    '~standard': type({
      'operations?': type(
        type({ 'limit?': 'number', 'name?': 'string', 'overage?': 'number', 'usage?': 'number' }),
      ).array(),
      'user?': type({
        'avatar?': 'string',
        'email?': 'string',
        'fullName?': 'string',
        'id?': 'string',
        'isPublic?': 'boolean',
        'username?': 'string',
      }),
    })['~standard'],
  },
})

export const getMocksHandler = defineHandler({
  response: {
    '~standard': type({
      'mocks?': type(
        type({
          'collection?': 'string',
          'environment?': 'string',
          'id?': 'string',
          'mockUrl?': 'string',
          'owner?': 'string',
          'uid?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postMocksHandler = defineHandler({
  json: {
    '~standard': type({ 'mock?': type({ 'collection?': 'string', 'environment?': 'string' }) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'mock?': type({
        'collection?': 'string',
        'environment?': 'string',
        'id?': 'string',
        'mockUrl?': 'string',
        'owner?': 'string',
        'uid?': 'string',
      }),
    })['~standard'],
  },
})

export const getMocksMockUidHandler = defineHandler({
  param: { '~standard': type({ mock_uid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'mock?': type({
        'collection?': 'string',
        'environment?': 'string',
        'id?': 'string',
        'mockUrl?': 'string',
        'owner?': 'string',
        'uid?': 'string',
      }),
    })['~standard'],
  },
})

export const putMocksMockUidHandler = defineHandler({
  param: { '~standard': type({ mock_uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'mock?': type({
        'description?': 'string',
        'environment?': 'string',
        'name?': 'string',
        'private?': 'boolean',
        'versionTag?': 'string',
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'mock?': type({
        'collection?': 'string',
        'config?': type({
          'headers?': 'unknown[]',
          'matchBody?': 'boolean',
          'matchQueryParams?': 'boolean',
          'matchWildcards?': 'boolean',
        }),
        'environment?': 'string',
        'id?': 'string',
        'mockUrl?': 'string',
        'name?': 'string',
        'owner?': 'string',
        'uid?': 'string',
      }),
    })['~standard'],
  },
})

export const deleteMocksMockUidHandler = defineHandler({
  param: { '~standard': type({ mock_uid: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'mock?': type({ 'id?': 'string', 'uid?': 'string' }) })['~standard'],
  },
})

export const postMocksMockUidPublishHandler = defineHandler({
  param: { '~standard': type({ mock_uid: 'string' })['~standard'] },
  response: { '~standard': type({ 'mock?': type({ 'id?': 'string' }) })['~standard'] },
})

export const deleteMocksMockUidUnpublishHandler = defineHandler({
  param: { '~standard': type({ mock_uid: 'string' })['~standard'] },
  response: { '~standard': type({ 'mock?': type({ 'id?': 'string' }) })['~standard'] },
})

export const getMonitorsHandler = defineHandler({
  response: {
    '~standard': type({
      'monitors?': type(
        type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const postMonitorsHandler = defineHandler({
  json: {
    '~standard': type({
      'monitor?': type({
        'collection?': 'string',
        'environment?': 'string',
        'name?': 'string',
        'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'monitor?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
    })['~standard'],
  },
})

export const getMonitorsMonitorUidHandler = defineHandler({
  param: { '~standard': type({ monitor_uid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'monitor?': type({
        'collectionUid?': 'string',
        'distribution?': 'unknown[]',
        'environmentUid?': 'string',
        'id?': 'string',
        'lastRun?': type({
          'finishedAt?': 'string',
          'startedAt?': 'string',
          'stats?': type({
            'assertions?': type({ 'failed?': 'number', 'total?': 'number' }),
            'requests?': type({ 'total?': 'number' }),
          }),
          'status?': 'string',
        }),
        'name?': 'string',
        'notifications?': type({
          'onError?': type(type({ 'email?': 'string' })).array(),
          'onFailure?': type(type({ 'email?': 'string' })).array(),
        }),
        'options?': type({
          'followRedirects?': 'boolean',
          'requestDelay?': 'number',
          'requestTimeout?': 'number',
          'strictSSL?': 'boolean',
        }),
        'owner?': 'string',
        'schedule?': type({ 'cron?': 'string', 'nextRun?': 'string', 'timezone?': 'string' }),
        'uid?': 'string',
      }),
    })['~standard'],
  },
})

export const putMonitorsMonitorUidHandler = defineHandler({
  param: { '~standard': type({ monitor_uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'monitor?': type({
        'name?': 'string',
        'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'monitor?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
    })['~standard'],
  },
})

export const deleteMonitorsMonitorUidHandler = defineHandler({
  param: { '~standard': type({ monitor_uid: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'monitor?': type({ 'id?': 'string', 'uid?': 'string' }) })['~standard'],
  },
})

export const postMonitorsMonitorUidRunHandler = defineHandler({
  param: { '~standard': type({ monitor_uid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'run?': type({
        'executions?': type(
          type({
            'id?': 'number',
            'item?': type({ 'id?': 'string', 'name?': 'string' }),
            'request?': type({
              'body?': type({ 'contentLength?': 'number', 'mode?': 'string' }),
              'headers?': type({
                'accept?': 'string',
                'accept-encoding?': 'string',
                'content-length?': 'number',
                'content-type?': 'string',
              }),
              'method?': 'string',
              'timestamp?': 'string',
              'url?': 'string',
            }),
            'response?': type({
              'body?': type({ 'contentLength?': 'number' }),
              'code?': 'number',
              'headers?': type({
                'connection?': 'string',
                'content-encoding?': 'string',
                'content-type?': 'string',
                'date?': 'string',
                'transfer-encoding?': 'string',
              }),
              'responseSize?': 'number',
              'responseTime?': 'number',
            }),
          }),
        ).array(),
        'failures?': type(
          type({
            'assertion?': type({ 'Status code is 400?': 'boolean' }),
            'executionId?': 'number',
            'message?': 'string',
            'name?': 'string',
          }),
        ).array(),
        'info?': type({
          'collectionUid?': 'string',
          'finishedAt?': 'string',
          'jobId?': 'string',
          'monitorId?': 'string',
          'name?': 'string',
          'startedAt?': 'string',
          'status?': 'string',
        }),
        'stats?': type({
          'assertions?': type({ 'failed?': 'number', 'total?': 'number' }),
          'requests?': type({ 'failed?': 'number', 'total?': 'number' }),
        }),
      }),
    })['~standard'],
  },
})

export const postWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'workspace?': 'string' })['~standard'] },
  json: {
    '~standard': type({ 'webhook?': type({ 'collection?': 'string', 'name?': 'string' }) })[
      '~standard'
    ],
  },
})

export const getWorkspacesHandler = defineHandler({
  response: {
    '~standard': type({
      'workspaces?': type(type({ 'id?': 'string', 'name?': 'string', 'type?': 'string' })).array(),
    })['~standard'],
  },
})

export const postWorkspacesHandler = defineHandler({
  json: {
    '~standard': type({
      'workspace?': type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'description?': 'string',
        'environments?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'mocks?': type(type({ 'id?': 'string' })).array(),
        'monitors?': type(type({ 'id?': 'string' })).array(),
        'name?': 'string',
        'type?': 'string',
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) })['~standard'],
  },
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  param: { '~standard': type({ workspace_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'workspace?': type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'description?': 'string',
        'environments?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'id?': 'string',
        'name?': 'string',
        'type?': 'string',
      }),
    })['~standard'],
  },
})

export const putWorkspacesWorkspaceIdHandler = defineHandler({
  param: { '~standard': type({ workspace_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'workspace?': type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'description?': 'string',
        'environments?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'mocks?': type(type({ 'id?': 'string' })).array(),
        'monitors?': type(type({ 'id?': 'string' })).array(),
        'name?': 'string',
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) })['~standard'],
  },
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  param: { '~standard': type({ workspace_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'workspace?': type({ 'id?': 'string' }) })['~standard'] },
})

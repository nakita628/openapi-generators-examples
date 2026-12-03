import { Elysia, t } from 'elysia'
import { ApisModel } from './model'

export const apis = new Elysia()
  .get('/apis', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.getAllApIsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['API'],
      summary: 'Get all APIs',
      description:
        'This call fetches all the APIs present in the specified workspace\n\nResponse contains an array named `apis` which would contain all the details of APIs present in the workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getAllApIs',
    },
  })
  .post('/apis', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createApiQuery,
    body: ApisModel.createApiBody,
    response: { 200: ApisModel.createApiResponse200 },
    detail: {
      tags: ['API'],
      summary: 'Create API',
      description:
        'This call creates a new API with a default API Version.  \n\nRequest body should contain an `api` object which should atleast have a property `name`.\n\nResponse contains an `api` object with all the details related to the created API, namely, `id`, `name`, `summary`, `description`, etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createApi',
    },
  })
  .get('/apis/:apiId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.singleApiParams,
    response: { 200: ApisModel.singleApiResponse200 },
    detail: {
      tags: ['API'],
      summary: 'Single API',
      description:
        'This call fetches a single API having the specified id.\n\nResponse contains an `api` object with all the details related to the queried API, namely, `id`, `name`, `summary`, `description` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleApi',
    },
  })
  .put('/apis/:apiId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApisModel.updateAnApiParams,
    body: ApisModel.updateAnApiBody,
    response: { 200: ApisModel.updateAnApiResponse200 },
    detail: {
      tags: ['API'],
      summary: 'Update an API',
      description:
        'This call updates an existing API .  \n\nRequest body should contain an `api` object which should have the fields to be updated. Only `name`, `summary` and `description` fields can be edited for an API.\n\nResponse contains an `api` object with all the details related to the created API, namely, `id`, `name`, `summary`, `description` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateAnApi',
    },
  })
  .delete('/apis/:apiId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAnApiParams,
    response: { 200: ApisModel.deleteAnApiResponse200 },
    detail: {
      tags: ['API'],
      summary: 'Delete an API',
      description:
        'This call deletes an existing API having the specified id.  \n\nResponse contains an `api` object with `id` of the API which was deleted.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteAnApi',
    },
  })
  .get('/apis/:apiId/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getAllApiVersionsParams,
    response: { 200: ApisModel.getAllApiVersionsResponse200 },
    detail: {
      tags: ['API', 'API Version'],
      summary: 'Get All API Versions',
      description:
        'This call fetches details about the all the API Versions in the specified API.\n\nThe response will contain an array `versions` object which would be a list of all the API Version along with their details.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getAllApiVersions',
    },
  })
  .post('/apis/:apiId/versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createApiVersionParams,
    body: ApisModel.createApiVersionBody,
    response: { 200: ApisModel.createApiVersionResponse200 },
    detail: {
      tags: ['API', 'API Version'],
      summary: 'Create API Version',
      description:
        'This call creates a new API version in the specified API.  \n\nRequest body should contain a `version` object which should have fields:\n\n<table>\n<tr>\n\t<td>name</td>\n\t<td>Required. Name of the API Version</td>\n</tr>\n<tr>\n\t<td>source</td>\n\t<td>\n\t\tIf specified, it will copy the contents of the specified api version to create a new api verison.\n\t\t<table>\n\t\t\t<tr>\n\t\t\t\t<td>id</td>\n\t\t\t\t<td>Required. Id of the apiversion from where the details are to be copied</td>\n\t\t\t</tr>\n\t\t\t<tr>\n\t\t\t\t<td>schema</td>\n\t\t\t\t<td>Boolean. If true then copies the schema from the specified api version</td>\n\t\t\t</tr>\n\t\t\t<tr>\n\t\t\t\t<td>relations</td>\n\t\t\t\t<td>Object. {"&lt;relationType&gt;": true/false}.  \n\t\t\t\t\tAllowed relation types are `mock`, `monitor`, `documentation`, `contracttest`, `integrationtest`, `testsuite`, `environment`\n\t\t\t\tRelation types which should be copied over to the new api verison</td>\n\t\t\t</tr>\n\t\t</table>\n\t</td>\n</tr>\n</table>\n\nResponse contains a `version` object with all the details related to the created API Version, namely, `id`, `name`, `api`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createApiVersion',
    },
  })
  .get('/apis/:apiId/versions/:apiVersionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getAnApiVersionParams,
    response: { 200: ApisModel.getAnApiVersionResponse200 },
    detail: {
      tags: ['API', 'API Version'],
      summary: 'Get an API Version',
      description:
        'This call fetches details about the specified API Version.\n\nThe response will contain a `version` object which would contain all the details of the API Version.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getAnApiVersion',
    },
  })
  .put('/apis/:apiId/versions/:apiVersionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApisModel.updateAnApiVersionParams,
    body: ApisModel.updateAnApiVersionBody,
    response: { 200: ApisModel.updateAnApiVersionResponse200 },
    detail: {
      tags: ['API', 'API Version'],
      summary: 'Update an API Version',
      description:
        'This call updates an existing API Version.  \n\nRequest body should contain a `version` object with the fields which need to be updated. Only field which can be updated is `name`.\n\nResponse contains a `version` object with all the details related to the created API Version, namely, `id`, `name`, `api` etc.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateAnApiVersion',
    },
  })
  .delete('/apis/:apiId/versions/:apiVersionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAnApiVersionParams,
    response: { 200: ApisModel.deleteAnApiVersionResponse200 },
    detail: {
      tags: ['API', 'API Version'],
      summary: 'Delete an API Version',
      description:
        'This call deletes an existing API Version having the specified id.  \n\nResponse contains an `version` object with `id` of the API Version which was deleted.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteAnApiVersion',
    },
  })
  .get('/apis/:apiId/versions/:apiVersionId/contracttest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getContractTestRelationsParams,
    response: { 200: ApisModel.getContractTestRelationsResponse200 },
    detail: {
      tags: ['API', 'Relations'],
      summary: 'Get contract test relations',
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getContractTestRelations',
    },
  })
  .get('/apis/:apiId/versions/:apiVersionId/documentation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getDocumentationRelationsParams,
    response: { 200: ApisModel.getDocumentationRelationsResponse200 },
    detail: {
      tags: ['API', 'Relations'],
      summary: 'Get  documentation relations',
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getDocumentationRelations',
    },
  })
  .get('/apis/:apiId/versions/:apiVersionId/environment', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getEnvironmentRelationsParams,
    response: { 200: ApisModel.getEnvironmentRelationsResponse200 },
    detail: {
      tags: ['API', 'Relations'],
      summary: 'Get environment relations',
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getEnvironmentRelations',
    },
  })
  .get('/apis/:apiId/versions/:apiVersionId/integrationtest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getIntegrationTestRelationsParams,
    response: { 200: ApisModel.getIntegrationTestRelationsResponse200 },
    detail: {
      tags: ['API', 'Relations'],
      summary: 'Get integration test relations',
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getIntegrationTestRelations',
    },
  })
  .get('/apis/:apiId/versions/:apiVersionId/monitor', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getMonitorRelationsParams,
    response: { 200: ApisModel.getMonitorRelationsResponse200 },
    detail: {
      tags: ['API', 'Relations'],
      summary: 'Get monitor relations',
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getMonitorRelations',
    },
  })
  .get('/apis/:apiId/versions/:apiVersionId/relations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getLinkedRelationsParams,
    response: { 200: ApisModel.getLinkedRelationsResponse200 },
    detail: {
      tags: ['API', 'Relations'],
      summary: 'Get linked relations',
      description:
        'This call fetches all the relations which are linked to the specified API version along with their details.\n\nThe response will contain a `relations` object which lists all the relation types which are linked to the API version. Each of the relation type will be an object which details the relations of this type. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getLinkedRelations',
    },
  })
  .post('/apis/:apiId/versions/:apiVersionId/relations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createRelationsParams,
    body: ApisModel.createRelationsBody,
    response: { 200: ApisModel.createRelationsResponse200 },
    detail: {
      tags: ['API', 'Relations'],
      summary: 'Create relations',
      description:
        'This call allows you to add existing Postman entities as new relations to an API. The request body should contain the relations to be created along with an array of entity IDs. \n\n<table>\n  <tr>\n    <th>Relation</th>\n    <th>Entity ID type</th>\n  <tr>\n  <tr>\n    <td>contracttest</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>integrationtest</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>documentation</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>testsuite</td>\n    <td>Collection UIDs</td>\n  </tr>\n  <tr>\n    <td>environment</td>\n    <td>Environment UIDs</td>\n  </tr>\n  <tr>\n    <td>mock</td>\n    <td>Mock IDs</td>\n  </tr>\n  <tr>\n    <td>monitor</td>\n    <td>Monitor IDs</td>\n  </tr>\n</table>\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createRelations',
    },
  })
  .post('/apis/:apiId/versions/:apiVersionId/schemas', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createSchemaParams,
    body: ApisModel.createSchemaBody,
    response: { 200: ApisModel.createSchemaResponse200 },
    detail: {
      tags: ['API', 'Schema'],
      summary: 'Create Schema',
      description:
        'This call creates a new schema.\n\nRequest body should contain a `schema` object which should atleast have these properties with `string` values:\n\n- **`type`**: Allowed types are `openapi3`, `openapi2`, `openapi1`, `raml` and `graphql`.\n- **`language`** : Allowed languages are `json` and `yaml` for OpenAPI and RAML schema types. GraphQL schema type accepts only `graphql` language.\n- **`schema`**: Optional. If passed, must be the content of the schema as a `string`.\n\nResponse contains a `schema` object with all the details related to the created schema, namely, `id`, `language`, `type` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createSchema',
    },
  })
  .get('/apis/:apiId/versions/:apiVersionId/schemas/:schemaId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getSchemaParams,
    response: { 200: ApisModel.getSchemaResponse200 },
    detail: {
      tags: ['API', 'Schema'],
      summary: 'Get Schema',
      description:
        'This call fetches a single schema having the specified id.\n\nResponse contains a `schema` object with all the details related to the schema, namely, `id`, `language`, `type`, `schema` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getSchema',
    },
  })
  .put('/apis/:apiId/versions/:apiVersionId/schemas/:schemaId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApisModel.updateSchemaParams,
    body: ApisModel.updateSchemaBody,
    response: { 200: ApisModel.updateSchemaResponse200 },
    detail: {
      tags: ['API', 'Schema'],
      summary: 'Update Schema',
      description:
        'This call updates an existing schema.\n\nRequest body should contain a `schema` object which should atleast have these properties with `string` values:\n\n- **`type`**: Allowed types are `openapi3`, `openapi2`, `openapi1`, `raml` and `graphql`.\n- **`language`** : Allowed languages are `json` and `yaml` for OpenAPI and RAML schema types. GraphQL schema type accepts only `graphql` language.\n- **`schema`**: Optional. If passed, must be the content of the schema as a `string`.\n\nResponse contains a `schema` object with all the details related to the created schema, namely, `id`, `language`, `type` etc. \n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateSchema',
    },
  })
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId/collections',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createCollectionFromSchemaParams,
      query: ApisModel.createCollectionFromSchemaQuery,
      body: ApisModel.createCollectionFromSchemaBody,
      response: { 200: ApisModel.createCollectionFromSchemaResponse200 },
      detail: {
        tags: ['API', 'Schema'],
        summary: 'Create collection from schema',
        description:
          'This call creates a collection and links it to an API as one or multiple relations. \n\nRequest body requires two keys:\n- `name` - Name of the collection to be created.\n- `relations` - A list of relation(s) to be created.\n\nThe allowed relation types are `contracttest`, `integrationtest`, `testsuite`, and `documentation`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
        operationId: 'createCollectionFromSchema',
      },
    },
  )
  .get('/apis/:apiId/versions/:apiVersionId/testsuite', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApisModel.getTestSuiteRelationsParams,
    response: { 200: ApisModel.getTestSuiteRelationsResponse200 },
    detail: {
      tags: ['API', 'Relations'],
      summary: 'Get test suite relations',
      description:
        'This call fetches all the relations by type which are linked to the specified API version along with their details.\n\nThe response will contain an array with key `{{relationType}}`. Each of the item will consist of all the details related each of the relation.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'getTestSuiteRelations',
    },
  })
  .put(
    '/apis/:apiId/versions/:apiVersionId/:entityType/:entityId/syncWithSchema',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.syncRelationsWithSchemaParams,
      response: {
        200: ApisModel.syncRelationsWithSchemaResponse200,
        400: ApisModel.syncRelationsWithSchemaResponse400,
      },
      detail: {
        tags: ['API', 'Relations'],
        summary: 'Sync relations with schema',
        description:
          'This call allows you to keep the relation in sync with the API schema.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
        operationId: 'syncRelationsWithSchema',
      },
    },
  )

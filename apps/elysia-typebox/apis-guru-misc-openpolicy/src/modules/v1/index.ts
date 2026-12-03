import { Elysia, t } from 'elysia'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
  _200SingleResultSchema,
  _400Schema,
  _404Schema,
  DataSchemaSchema,
  PartialQuerySchemaSchema,
  PatchesSchemaSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    _200Explanations: _200ExplanationsSchema,
    _200Metrics: _200MetricsSchema,
    _200Provenance: _200ProvenanceSchema,
    _200Result: _200ResultSchema,
    _200SingleResult: _200SingleResultSchema,
    _400: _400Schema,
    _404: _404Schema,
    DataSchema: DataSchemaSchema,
    PartialQuerySchema: PartialQuerySchemaSchema,
    PatchesSchema: PatchesSchemaSchema,
  })
  .post('/v1/compile', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postCompileQuery,
    body: 'PartialQuerySchema',
    response: { 200: V1Model.postCompileResponse200, 400: '_400', 500: '_400' },
    detail: {
      tags: ['Compile API'],
      summary: 'Compile',
      description:
        'This API endpoint allows you to partially evaluate Rego queries and obtain a simplified version of the policy. The example below assumes that OPA has been given the following policy (use `PUT /v1/policies/{path}`):\n\n```yaml\npackage example\nallow {\n  input.subject.clearance_level >= data.reports[_].clearance_level\n}\n```\nCompile API **request body** so that it contain the following fields:\n\n| Field | Type | Required | Description |\n| --- | --- | --- | --- |\n| `query` | `string` | Yes | The query to partially evaluate and compile. |\n| `input` | `any` | No | The input document to use during partial evaluation (default: undefined). |\n| `unknowns` | `array[string]` | No | The terms to treat as unknown during partial evaluation (default: `["input"]`]). |\n\nFor example:\n\n```json\n{\n  "query": "data.example.allow == true",\n  "input": {\n    "subject": {\n      "clearance_level": 4\n    }\n  },\n  "unknowns": [\n    "data.reports"\n    ]\n}\n```\n### Partial evaluation\nIn some cases, the result of partial valuation is a conclusive, unconditional answer. See [the guidance](https://www.openpolicyagent.org/docs/latest/rest-api/#unconditional-results-from-partial-evaluation) for details.',
      operationId: 'postCompile',
    },
  })
  .get('/v1/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getConfigQuery,
    response: { 200: '_200SingleResult', 500: '_400' },
    detail: {
      tags: ['Config API'],
      summary: 'Get configurations',
      description:
        'This API endpoint responds with active configuration (result response)\n\n---\n**Note**\nThe `credentials` field in the `services` configuration and\n\nThe `private_key` and `key` fields in the `keys` configuration will be omitted from the API response\n\n---',
      operationId: 'getConfig',
    },
  })
  .get('/v1/data/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDocumentParams,
    query: V1Model.getDocumentQuery,
    response: { 200: V1Model.getDocumentResponse200, 400: '_400', 500: '_400' },
    detail: {
      tags: ['Data API'],
      summary: 'Get a document',
      description:
        'This API endpoint returns the document specified by `path`.\n\nThe server will return a *bad request* (400) response if either:\n- The query requires an input document and you do not provide it\n- You provide the input document but the query has already defined it.',
      operationId: 'getDocument',
    },
  })
  .put('/v1/data/:path', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putDocumentParams,
    headers: V1Model.putDocumentHeaders,
    body: 'DataSchema',
    response: { 204: t.Void(), 304: t.Void(), 400: '_400', 404: '_404', 500: '_400' },
    detail: {
      tags: ['Data API'],
      summary: 'Create or overwrite a document',
      description:
        'If the path does not refer to an existing document (for example *us-west/servers*), the server will attempt to create all the necessary containing documents.\n\nThis behavior is similar to the Unix command [mkdir -p](https://en.wikipedia.org/wiki/Mkdir#Options).',
      operationId: 'putDocument',
    },
  })
  .post('/v1/data/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDocumentWithPathParams,
    query: V1Model.getDocumentWithPathQuery,
    response: { 200: V1Model.getDocumentWithPathResponse200, 400: '_400', 500: '_400' },
    detail: {
      tags: ['Data API'],
      summary: 'Get a document (with input)',
      description:
        'The server will return a *bad request* (400) response if either:\n- The query requires an input document and you do not provide it\n- You provided an input document but the query has already defined it.\n\nIf `path` indexes into an array, the server will attempt to convert the array index to an integer. If the path element cannot be converted to an integer, a *not found* response (404) will be returned.',
      operationId: 'getDocumentWithPath',
    },
  })
  .delete('/v1/data/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDocumentParams,
    response: { 204: t.Void(), 404: '_404', 500: '_400' },
    detail: {
      tags: ['Data API'],
      summary: 'Delete a document',
      description: 'This API endpoint deletes an existing document from the server',
      operationId: 'deleteDocument',
    },
  })
  .patch('/v1/data/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchDocumentParams,
    body: 'PatchesSchema',
    response: { 204: t.Void(), 400: '_400', 404: '_404', 500: '_400' },
    detail: {
      tags: ['Data API'],
      summary: 'Update a document',
      description:
        'This API endpoint updates an existing document on the server by describing the changes required (using [JSON patch operations](http://jsonpatch.com/))',
      operationId: 'patchDocument',
    },
  })
  .get('/v1/policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getPoliciesQuery,
    response: { 200: '_200Result', 500: '_400' },
    detail: {
      tags: ['Policy API'],
      summary: 'List policies',
      description:
        'This API endpoint responds with a list of all policy modules on the server (result response)',
      operationId: 'getPolicies',
    },
  })
  .get('/v1/policies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPolicyModuleParams,
    query: V1Model.getPolicyModuleQuery,
    response: { 200: '_200Result', 404: '_404', 500: '_400' },
    detail: {
      tags: ['Policy API'],
      summary: 'Get a policy module',
      description: 'This API endpoint returns the details of the specified policy module (`{id}`)',
      operationId: 'getPolicyModule',
    },
  })
  .put('/v1/policies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.putPolicyModuleParams,
    query: V1Model.putPolicyModuleQuery,
    response: { 200: '_200Result', 400: '_400', 500: '_400' },
    detail: {
      tags: ['Policy API'],
      summary: 'Create or update a policy module',
      description:
        "- If the policy module does not exist, it is created.\n- If the policy module already exists, it is replaced.\n\nIf the policy module isn't correctly defined, a *bad request* (400) response is returned.\n\n### Example policy module\n```yaml\npackage opa.examples\n\nimport data.servers\nimport data.networks\nimport data.ports\n\npublic_servers[server] {\n  some k, m\n  \tserver := servers[_]\n  \tserver.ports[_] == ports[k].id\n  \tports[k].networks[_] == networks[m].id\n  \tnetworks[m].public == true\n}\n```",
      operationId: 'putPolicyModule',
    },
  })
  .delete('/v1/policies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deletePolicyModuleParams,
    query: V1Model.deletePolicyModuleQuery,
    response: { 200: V1Model.deletePolicyModuleResponse200, 400: '_400', 404: '_404', 500: '_400' },
    detail: {
      tags: ['Policy API'],
      summary: 'Delete a policy module',
      description: 'This API endpoint removes an existing policy module from the server',
      operationId: 'deletePolicyModule',
    },
  })
  .get('/v1/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getQueryQuery,
    response: { 200: V1Model.getQueryResponse200, 400: '_400', 500: '_400' },
    detail: {
      tags: ['Query API'],
      summary: 'Execute an ad-hoc query (simple)',
      description:
        'This API endpoint returns bindings for the variables in the query.\n\nFor more complex JSON queries, use `POST /v1/query` instead.',
      operationId: 'getQuery',
    },
  })
  .post('/v1/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.postQueryQuery,
    response: { 200: V1Model.postQueryResponse200, 400: '_400', 500: '_400', 501: t.Void() },
    detail: {
      tags: ['Query API'],
      summary: 'Execute an ad-hoc query (complex)',
      description:
        'This API endpoint returns bindings for the variables in the query.\n\nFor simpler JSON queries, you may use `GET /v1/query` instead.',
      operationId: 'postQuery',
    },
  })

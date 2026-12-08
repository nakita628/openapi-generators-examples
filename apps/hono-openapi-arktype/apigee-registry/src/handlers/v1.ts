import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApiSchema,
  ApiDeploymentSchema,
  ApiSpecSchema,
  ApiVersionSchema,
  ArtifactSchema,
  ListApiDeploymentRevisionsResponseSchema,
  ListApiDeploymentsResponseSchema,
  ListApiSpecRevisionsResponseSchema,
  ListApiSpecsResponseSchema,
  ListApiVersionsResponseSchema,
  ListApisResponseSchema,
  ListArtifactsResponseSchema,
  RollbackApiDeploymentRequestSchema,
  RollbackApiSpecRequestSchema,
  StatusSchema,
  TagApiDeploymentRevisionRequestSchema,
  TagApiSpecRevisionRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/projects/:project/locations/:location/apis',
    describeRoute({
      tags: ['Registry'],
      description: 'ListApis returns matching APIs.',
      operationId: 'Registry_ListApis',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListApisResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string' })),
    validator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis',
    describeRoute({
      tags: ['Registry'],
      description: 'CreateApi creates a specified API.',
      operationId: 'Registry_CreateApi',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string' })),
    validator('query', type({ 'apiId?': 'string' })),
    validator('json', ApiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api',
    describeRoute({
      tags: ['Registry'],
      description: 'GetApi returns a specified API.',
      operationId: 'Registry_GetApi',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', api: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api',
    describeRoute({
      tags: ['Registry'],
      description: 'DeleteApi removes a specified API and all of the resources that it\n owns.',
      operationId: 'Registry_DeleteApi',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', api: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api',
    describeRoute({
      tags: ['Registry'],
      description: 'UpdateApi can be used to modify a specified API.',
      operationId: 'Registry_UpdateApi',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', api: 'string' })),
    validator(
      'query',
      type({
        'updateMask?': 'string',
        'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ApiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    describeRoute({
      tags: ['Registry'],
      description: 'ListApiDeployments returns matching deployments.',
      operationId: 'Registry_ListApiDeployments',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListApiDeploymentsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', api: 'string' })),
    validator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    describeRoute({
      tags: ['Registry'],
      description: 'CreateApiDeployment creates a specified deployment.',
      operationId: 'Registry_CreateApiDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiDeploymentSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', api: 'string' })),
    validator('query', type({ 'apiDeploymentId?': 'string' })),
    validator('json', ApiDeploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    describeRoute({
      tags: ['Registry'],
      description: 'GetApiDeployment returns a specified deployment.',
      operationId: 'Registry_GetApiDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiDeploymentSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', deployment: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    describeRoute({
      tags: ['Registry'],
      description:
        'DeleteApiDeployment removes a specified deployment, all revisions, and all\n child resources (e.g. artifacts).',
      operationId: 'Registry_DeleteApiDeployment',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', deployment: 'string' }),
    ),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    describeRoute({
      tags: ['Registry'],
      description: 'UpdateApiDeployment can be used to modify a specified deployment.',
      operationId: 'Registry_UpdateApiDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiDeploymentSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', deployment: 'string' }),
    ),
    validator(
      'query',
      type({
        'updateMask?': 'string',
        'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ApiDeploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:deleteRevision',
    describeRoute({
      tags: ['Registry'],
      description: 'DeleteApiDeploymentRevision deletes a revision of a deployment.',
      operationId: 'Registry_DeleteApiDeploymentRevision',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiDeploymentSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', deployment: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:listRevisions',
    describeRoute({
      tags: ['Registry'],
      description:
        'ListApiDeploymentRevisions lists all revisions of a deployment.\n Revisions are returned in descending order of revision creation time.',
      operationId: 'Registry_ListApiDeploymentRevisions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListApiDeploymentRevisionsResponseSchema) },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', deployment: 'string' }),
    ),
    validator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:rollback',
    describeRoute({
      tags: ['Registry'],
      description:
        'RollbackApiDeployment sets the current revision to a specified prior\n revision. Note that this creates a new revision with a new revision ID.',
      operationId: 'Registry_RollbackApiDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiDeploymentSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', deployment: 'string' }),
    ),
    validator('json', RollbackApiDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:tagRevision',
    describeRoute({
      tags: ['Registry'],
      description: 'TagApiDeploymentRevision adds a tag to a specified revision of a\n deployment.',
      operationId: 'Registry_TagApiDeploymentRevision',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiDeploymentSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', deployment: 'string' }),
    ),
    validator('json', TagApiDeploymentRevisionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    describeRoute({
      tags: ['Registry'],
      description: 'ListApiVersions returns matching versions.',
      operationId: 'Registry_ListApiVersions',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListApiVersionsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', api: 'string' })),
    validator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    describeRoute({
      tags: ['Registry'],
      description: 'CreateApiVersion creates a specified version.',
      operationId: 'Registry_CreateApiVersion',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiVersionSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', api: 'string' })),
    validator('query', type({ 'apiVersionId?': 'string' })),
    validator('json', ApiVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    describeRoute({
      tags: ['Registry'],
      description: 'GetApiVersion returns a specified version.',
      operationId: 'Registry_GetApiVersion',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiVersionSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', version: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    describeRoute({
      tags: ['Registry'],
      description:
        'DeleteApiVersion removes a specified version and all of the resources that\n it owns.',
      operationId: 'Registry_DeleteApiVersion',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', version: 'string' }),
    ),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    describeRoute({
      tags: ['Registry'],
      description: 'UpdateApiVersion can be used to modify a specified version.',
      operationId: 'Registry_UpdateApiVersion',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiVersionSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', version: 'string' }),
    ),
    validator(
      'query',
      type({
        'updateMask?': 'string',
        'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ApiVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    describeRoute({
      tags: ['Registry'],
      description: 'ListApiSpecs returns matching specs.',
      operationId: 'Registry_ListApiSpecs',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListApiSpecsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', version: 'string' }),
    ),
    validator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    describeRoute({
      tags: ['Registry'],
      description: 'CreateApiSpec creates a specified spec.',
      operationId: 'Registry_CreateApiSpec',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiSpecSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ project: 'string', location: 'string', api: 'string', version: 'string' }),
    ),
    validator('query', type({ 'apiSpecId?': 'string' })),
    validator('json', ApiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    describeRoute({
      tags: ['Registry'],
      description: 'GetApiSpec returns a specified spec.',
      operationId: 'Registry_GetApiSpec',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiSpecSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    describeRoute({
      tags: ['Registry'],
      description:
        'DeleteApiSpec removes a specified spec, all revisions, and all child\n resources (e.g. artifacts).',
      operationId: 'Registry_DeleteApiSpec',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    describeRoute({
      tags: ['Registry'],
      description: 'UpdateApiSpec can be used to modify a specified spec.',
      operationId: 'Registry_UpdateApiSpec',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiSpecSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'updateMask?': 'string',
        'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ApiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:deleteRevision',
    describeRoute({
      tags: ['Registry'],
      description: 'DeleteApiSpecRevision deletes a revision of a spec.',
      operationId: 'Registry_DeleteApiSpecRevision',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiSpecSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:getContents',
    describeRoute({
      tags: ['Registry'],
      description:
        'GetApiSpecContents returns the contents of a specified spec.\n If specs are stored with GZip compression, the default behavior\n is to return the spec uncompressed (the mime_type response field\n indicates the exact format returned).',
      operationId: 'Registry_GetApiSpecContents',
      responses: {
        '200': { description: 'OK', content: { '*/*': {} } },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:listRevisions',
    describeRoute({
      tags: ['Registry'],
      description:
        'ListApiSpecRevisions lists all revisions of a spec.\n Revisions are returned in descending order of revision creation time.',
      operationId: 'Registry_ListApiSpecRevisions',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListApiSpecRevisionsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:rollback',
    describeRoute({
      tags: ['Registry'],
      description:
        'RollbackApiSpec sets the current revision to a specified prior revision.\n Note that this creates a new revision with a new revision ID.',
      operationId: 'Registry_RollbackApiSpec',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiSpecSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    ),
    validator('json', RollbackApiSpecRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:tagRevision',
    describeRoute({
      tags: ['Registry'],
      description: 'TagApiSpecRevision adds a tag to a specified revision of a spec.',
      operationId: 'Registry_TagApiSpecRevision',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiSpecSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    ),
    validator('json', TagApiSpecRevisionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts',
    describeRoute({
      tags: ['Registry'],
      description: 'ListArtifacts returns matching artifacts.',
      operationId: 'Registry_ListArtifacts',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListArtifactsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string' })),
    validator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/artifacts',
    describeRoute({
      tags: ['Registry'],
      description: 'CreateArtifact creates a specified artifact.',
      operationId: 'Registry_CreateArtifact',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ArtifactSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string' })),
    validator('query', type({ 'artifactId?': 'string' })),
    validator('json', ArtifactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    describeRoute({
      tags: ['Registry'],
      description: 'GetArtifact returns a specified artifact.',
      operationId: 'Registry_GetArtifact',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ArtifactSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', artifact: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    describeRoute({
      tags: ['Registry'],
      description: 'ReplaceArtifact can be used to replace a specified artifact.',
      operationId: 'Registry_ReplaceArtifact',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ArtifactSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', artifact: 'string' })),
    validator('json', ArtifactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    describeRoute({
      tags: ['Registry'],
      description: 'DeleteArtifact removes a specified artifact.',
      operationId: 'Registry_DeleteArtifact',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', artifact: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact:getContents',
    describeRoute({
      tags: ['Registry'],
      description:
        'GetArtifactContents returns the contents of a specified artifact.\n If artifacts are stored with GZip compression, the default behavior\n is to return the artifact uncompressed (the mime_type response field\n indicates the exact format returned).',
      operationId: 'Registry_GetArtifactContents',
      responses: {
        '200': { description: 'OK', content: { '*/*': {} } },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', type({ project: 'string', location: 'string', artifact: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

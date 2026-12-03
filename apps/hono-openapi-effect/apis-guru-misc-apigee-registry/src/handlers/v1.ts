import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
      description: 'ListApis returns matching APIs.',
      operationId: 'Registry_ListApis',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListApisResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, location: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis',
    describeRoute({
      description: 'CreateApi creates a specified API.',
      operationId: 'Registry_CreateApi',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, location: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api',
    describeRoute({
      description: 'GetApi returns a specified API.',
      operationId: 'Registry_GetApi',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api',
    describeRoute({
      description: 'DeleteApi removes a specified API and all of the resources that it\n owns.',
      operationId: 'Registry_DeleteApi',
      responses: {
        '200': { content: {}, description: 'OK' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api',
    describeRoute({
      description: 'UpdateApi can be used to modify a specified API.',
      operationId: 'Registry_UpdateApi',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    describeRoute({
      description: 'ListApiDeployments returns matching deployments.',
      operationId: 'Registry_ListApiDeployments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListApiDeploymentsResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    describeRoute({
      description: 'CreateApiDeployment creates a specified deployment.',
      operationId: 'Registry_CreateApiDeployment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiDeploymentSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiDeploymentId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiDeploymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    describeRoute({
      description: 'GetApiDeployment returns a specified deployment.',
      operationId: 'Registry_GetApiDeployment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiDeploymentSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    describeRoute({
      description:
        'DeleteApiDeployment removes a specified deployment, all revisions, and all\n child resources (e.g. artifacts).',
      operationId: 'Registry_DeleteApiDeployment',
      responses: {
        '200': { content: {}, description: 'OK' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    describeRoute({
      description: 'UpdateApiDeployment can be used to modify a specified deployment.',
      operationId: 'Registry_UpdateApiDeployment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiDeploymentSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiDeploymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:deleteRevision',
    describeRoute({
      description: 'DeleteApiDeploymentRevision deletes a revision of a deployment.',
      operationId: 'Registry_DeleteApiDeploymentRevision',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiDeploymentSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:listRevisions',
    describeRoute({
      description:
        'ListApiDeploymentRevisions lists all revisions of a deployment.\n Revisions are returned in descending order of revision creation time.',
      operationId: 'Registry_ListApiDeploymentRevisions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListApiDeploymentRevisionsResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:rollback',
    describeRoute({
      description:
        'RollbackApiDeployment sets the current revision to a specified prior\n revision. Note that this creates a new revision with a new revision ID.',
      operationId: 'Registry_RollbackApiDeployment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiDeploymentSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RollbackApiDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:tagRevision',
    describeRoute({
      description: 'TagApiDeploymentRevision adds a tag to a specified revision of a\n deployment.',
      operationId: 'Registry_TagApiDeploymentRevision',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiDeploymentSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TagApiDeploymentRevisionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    describeRoute({
      description: 'ListApiVersions returns matching versions.',
      operationId: 'Registry_ListApiVersions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListApiVersionsResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    describeRoute({
      description: 'CreateApiVersion creates a specified version.',
      operationId: 'Registry_CreateApiVersion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiVersionSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ apiVersionId: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    describeRoute({
      description: 'GetApiVersion returns a specified version.',
      operationId: 'Registry_GetApiVersion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiVersionSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    describeRoute({
      description:
        'DeleteApiVersion removes a specified version and all of the resources that\n it owns.',
      operationId: 'Registry_DeleteApiVersion',
      responses: {
        '200': { content: {}, description: 'OK' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    describeRoute({
      description: 'UpdateApiVersion can be used to modify a specified version.',
      operationId: 'Registry_UpdateApiVersion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiVersionSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    describeRoute({
      description: 'ListApiSpecs returns matching specs.',
      operationId: 'Registry_ListApiSpecs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListApiSpecsResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    describeRoute({
      description: 'CreateApiSpec creates a specified spec.',
      operationId: 'Registry_CreateApiSpec',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiSpecSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ apiSpecId: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiSpecSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    describeRoute({
      description: 'GetApiSpec returns a specified spec.',
      operationId: 'Registry_GetApiSpec',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiSpecSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    describeRoute({
      description:
        'DeleteApiSpec removes a specified spec, all revisions, and all child\n resources (e.g. artifacts).',
      operationId: 'Registry_DeleteApiSpec',
      responses: {
        '200': { content: {}, description: 'OK' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    describeRoute({
      description: 'UpdateApiSpec can be used to modify a specified spec.',
      operationId: 'Registry_UpdateApiSpec',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiSpecSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiSpecSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:deleteRevision',
    describeRoute({
      description: 'DeleteApiSpecRevision deletes a revision of a spec.',
      operationId: 'Registry_DeleteApiSpecRevision',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiSpecSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:getContents',
    describeRoute({
      description:
        'GetApiSpecContents returns the contents of a specified spec.\n If specs are stored with GZip compression, the default behavior\n is to return the spec uncompressed (the mime_type response field\n indicates the exact format returned).',
      operationId: 'Registry_GetApiSpecContents',
      responses: {
        '200': { content: { '*/*': {} }, description: 'OK' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:listRevisions',
    describeRoute({
      description:
        'ListApiSpecRevisions lists all revisions of a spec.\n Revisions are returned in descending order of revision creation time.',
      operationId: 'Registry_ListApiSpecRevisions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListApiSpecRevisionsResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:rollback',
    describeRoute({
      description:
        'RollbackApiSpec sets the current revision to a specified prior revision.\n Note that this creates a new revision with a new revision ID.',
      operationId: 'Registry_RollbackApiSpec',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiSpecSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RollbackApiSpecRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:tagRevision',
    describeRoute({
      description: 'TagApiSpecRevision adds a tag to a specified revision of a spec.',
      operationId: 'Registry_TagApiSpecRevision',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiSpecSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TagApiSpecRevisionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts',
    describeRoute({
      description: 'ListArtifacts returns matching artifacts.',
      operationId: 'Registry_ListArtifacts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListArtifactsResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, location: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/artifacts',
    describeRoute({
      description: 'CreateArtifact creates a specified artifact.',
      operationId: 'Registry_CreateArtifact',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ArtifactSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, location: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ artifactId: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ArtifactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    describeRoute({
      description: 'GetArtifact returns a specified artifact.',
      operationId: 'Registry_GetArtifact',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ArtifactSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    describeRoute({
      description: 'ReplaceArtifact can be used to replace a specified artifact.',
      operationId: 'Registry_ReplaceArtifact',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ArtifactSchema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ArtifactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    describeRoute({
      description: 'DeleteArtifact removes a specified artifact.',
      operationId: 'Registry_DeleteArtifact',
      responses: {
        '200': { content: {}, description: 'OK' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact:getContents',
    describeRoute({
      description:
        'GetArtifactContents returns the contents of a specified artifact.\n If artifacts are stored with GZip compression, the default behavior\n is to return the artifact uncompressed (the mime_type response field\n indicates the exact format returned).',
      operationId: 'Registry_GetArtifactContents',
      responses: {
        '200': { content: { '*/*': {} }, description: 'OK' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
          description: 'Default error response',
        },
      },
      tags: ['Registry'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ApiSchema,
  ApiDeploymentSchema,
  ApiSpecSchema,
  ApiVersionSchema,
  ArtifactSchema,
  RollbackApiDeploymentRequestSchema,
  RollbackApiSpecRequestSchema,
  TagApiDeploymentRevisionRequestSchema,
  TagApiSpecRevisionRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/projects/:project/locations/:location/apis',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, location: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, location: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ApiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiDeploymentId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApiDeploymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ApiDeploymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:deleteRevision',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(RollbackApiDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:tagRevision',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(TagApiDeploymentRevisionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ apiVersionId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApiVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ApiVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ apiSpecId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApiSpecSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ApiSpecSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:deleteRevision',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(RollbackApiSpecRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:tagRevision',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(TagApiSpecRevisionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, location: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, location: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ artifactId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ArtifactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ArtifactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact:getContents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateDatabaseRequestSchema,
  CreateDatabaseBranchRequestSchema,
  CreateDatabaseSnapshotRequestSchema,
  RestoreDatabaseSnapshotRequestSchema,
  DatabaseComputeSettingsRequestSchema,
  RunDatabaseMigrationsRequestSchema,
  ResetDatabaseBranchRequestSchema,
  SplitTestSetupSchema,
  SiteSetupSchema,
  SnippetSchema,
  DeployFilesSchema,
  MetadataSchema,
  AgentRunnerSetupSchema,
  BuildHookSetupSchema,
  DevServerHookSetupSchema,
} from '../components'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.Literals(['all', 'owner', 'guest'])),
          page: Schema.optionalKey(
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
          per_page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_dns: Schema.optionalKey(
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
    sValidator('json', Schema.toStandardSchemaV1(SiteSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:site_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SiteSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ssl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/ssl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificate: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          ca_certificates: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ssl/certificates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/functions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/forms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/forms/:form_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, form_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/submissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          per_page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/files',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/assets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          content_type: Schema.String,
          visibility: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id/public_signature',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/files/:file_path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, file_path: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/snippets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SnippetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SnippetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/metadata',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/metadata',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MetadataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/build_hooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BuildHookSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/build_hooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BuildHookSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/build_hooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deploy-previews': Schema.optionalKey(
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
          production: Schema.optionalKey(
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
          state: Schema.optionalKey(
            Schema.Literals([
              'new',
              'pending_review',
              'accepted',
              'rejected',
              'enqueued',
              'building',
              'uploading',
              'uploaded',
              'preparing',
              'prepared',
              'processing',
              'processed',
              'ready',
              'error',
              'retrying',
            ]),
          ),
          branch: Schema.optionalKey(Schema.String),
          'latest-published': Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          per_page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deploy-previews': Schema.optionalKey(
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
          production: Schema.optionalKey(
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
          state: Schema.optionalKey(
            Schema.Literals([
              'new',
              'pending_review',
              'accepted',
              'rejected',
              'enqueued',
              'building',
              'uploading',
              'uploaded',
              'preparing',
              'prepared',
              'processing',
              'processed',
              'ready',
              'error',
              'retrying',
            ]),
          ),
          branch: Schema.optionalKey(Schema.String),
          'latest-published': Schema.optionalKey(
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
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeployFilesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ commit_ref: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeployFilesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deploy_id: Schema.String, site_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys/:deploy_id/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          per_page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch: Schema.optionalKey(Schema.String),
          clear_cache: Schema.optionalKey(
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
          commit_sha: Schema.optionalKey(Schema.String),
          draft: Schema.optionalKey(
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
          image: Schema.optionalKey(Schema.String),
          review_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          template_id: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zip: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                "A zip file containing the site files to build.\nOnly used with Content-Type 'multipart/form-data'.\nAlternatively, set Content-Type to 'application/zip' and send the zip as the raw request body (no 'zip' parameter needed).\n",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deployed-branches',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/unlink_repo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/enable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/disable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dns',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/dns',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/rollback',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/agent_runners',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AgentRunnerSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/service-instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/services/:addon/instances',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, addon: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/identity/:identity_id/users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          identity_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/identity/:identity_id/users/lookup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, identity_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SplitTestSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits/:split_test_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/traffic_splits/:split_test_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SplitTestSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/unpublish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          per_page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_servers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers/:dev_server_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, dev_server_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers/:dev_server_id/state',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, dev_server_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['starting', 'live', 'error', 'done']),
          task_id: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_server_hooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DevServerHookSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DevServerHookSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ai-gateway/token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateDatabaseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateDatabaseBranchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branches',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branch/:branch_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/branch/:branch_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch/:branch_id/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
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
          role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResetDatabaseBranchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/branch/:branch_id/compute/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatabaseComputeSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DatabaseComputeSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, name: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/migrations/:deploy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RunDatabaseMigrationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateDatabaseSnapshotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/snapshots',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/snapshot/:snapshot_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snapshot_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot/:snapshot_id/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snapshot_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RestoreDatabaseSnapshotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

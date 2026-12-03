import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        filter: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('owner'), Type.Literal('guest')]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    tbValidator(
      'query',
      Type.Object({
        configure_dns: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id', tbValidator('param', Type.Object({ site_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/sites/:site_id',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:site_id',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ssl',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/ssl',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        certificate: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        ca_certificates: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ssl/certificates',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('query', Type.Object({ domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/functions',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/forms',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/forms/:form_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), form_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/submissions',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/files',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/assets',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        size: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        content_type: Type.String(),
        visibility: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), asset_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/assets/:asset_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), asset_id: Type.String() })),
    tbValidator('query', Type.Object({ state: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/assets/:asset_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), asset_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id/public_signature',
    tbValidator('param', Type.Object({ site_id: Type.String(), asset_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/files/:file_path',
    tbValidator('param', Type.Object({ site_id: Type.String(), file_path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/snippets',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets/:snippet_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), snippet_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/snippets/:snippet_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), snippet_id: Type.String() })),
    tbValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/snippets/:snippet_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), snippet_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/metadata',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/metadata',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/build_hooks',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', BuildHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/build_hooks/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    tbValidator('json', BuildHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/build_hooks/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'deploy-previews': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        production: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        state: Type.Optional(
          Type.Union([
            Type.Literal('new'),
            Type.Literal('pending_review'),
            Type.Literal('accepted'),
            Type.Literal('rejected'),
            Type.Literal('enqueued'),
            Type.Literal('building'),
            Type.Literal('uploading'),
            Type.Literal('uploaded'),
            Type.Literal('preparing'),
            Type.Literal('prepared'),
            Type.Literal('processing'),
            Type.Literal('processed'),
            Type.Literal('ready'),
            Type.Literal('error'),
            Type.Literal('retrying'),
          ]),
        ),
        branch: Type.Optional(Type.String()),
        'latest-published': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'deploy-previews': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        production: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        state: Type.Optional(
          Type.Union([
            Type.Literal('new'),
            Type.Literal('pending_review'),
            Type.Literal('accepted'),
            Type.Literal('rejected'),
            Type.Literal('enqueued'),
            Type.Literal('building'),
            Type.Literal('uploading'),
            Type.Literal('uploaded'),
            Type.Literal('preparing'),
            Type.Literal('prepared'),
            Type.Literal('processing'),
            Type.Literal('processed'),
            Type.Literal('ready'),
            Type.Literal('error'),
            Type.Literal('retrying'),
          ]),
        ),
        branch: Type.Optional(Type.String()),
        'latest-published': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        title: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DeployFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys/:deploy_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), deploy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/deploys/:deploy_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), deploy_id: Type.String() })),
    tbValidator('query', Type.Object({ commit_ref: Type.Optional(Type.String()) })),
    tbValidator('json', DeployFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/deploys/:deploy_id',
    tbValidator('param', Type.Object({ deploy_id: Type.String(), site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys/:deploy_id/restore',
    tbValidator('param', Type.Object({ site_id: Type.String(), deploy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/builds',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/builds',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        branch: Type.Optional(Type.String()),
        clear_cache: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_sha: Type.Optional(Type.String()),
        draft: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        image: Type.Optional(Type.String()),
        review_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        template_id: Type.Optional(Type.String()),
        title: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        zip: Type.Optional(
          Type.String({
            description:
              "A zip file containing the site files to build.\nOnly used with Content-Type 'multipart/form-data'.\nAlternatively, set Content-Type to 'application/zip' and send the zip as the raw request body (no 'zip' parameter needed).\n",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deployed-branches',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/unlink_repo',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/enable',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/disable',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('query', Type.Object({ reason: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dns',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/dns',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/rollback',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/agent_runners',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', AgentRunnerSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/service-instances',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/services/:addon/instances',
    tbValidator('param', Type.Object({ site_id: Type.String(), addon: Type.String() })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    tbValidator(
      'param',
      Type.Object({ site_id: Type.String(), addon: Type.String(), instance_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    tbValidator(
      'param',
      Type.Object({ site_id: Type.String(), addon: Type.String(), instance_id: Type.String() }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    tbValidator(
      'param',
      Type.Object({ site_id: Type.String(), addon: Type.String(), instance_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/identity/:identity_id/users/:user_id',
    tbValidator(
      'param',
      Type.Object({ site_id: Type.String(), identity_id: Type.String(), user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/identity/:identity_id/users/lookup',
    tbValidator('param', Type.Object({ site_id: Type.String(), identity_id: Type.String() })),
    tbValidator('json', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', SplitTestSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits/:split_test_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), split_test_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/traffic_splits/:split_test_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), split_test_id: Type.String() })),
    tbValidator('json', SplitTestSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/publish',
    tbValidator('param', Type.Object({ site_id: Type.String(), split_test_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/unpublish',
    tbValidator('param', Type.Object({ site_id: Type.String(), split_test_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('query', Type.Object({ branch: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_servers',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('query', Type.Object({ branch: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers/:dev_server_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), dev_server_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers/:dev_server_id/state',
    tbValidator('param', Type.Object({ site_id: Type.String(), dev_server_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        state: Type.Union([
          Type.Literal('starting'),
          Type.Literal('live'),
          Type.Literal('error'),
          Type.Literal('done'),
        ]),
        task_id: Type.Optional(Type.String()),
        error: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_server_hooks',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', DevServerHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/dev_server_hooks/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    tbValidator('json', DevServerHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_server_hooks/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ai-gateway/token',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(
          Type.Union([Type.Literal('netlifydb_owner'), Type.Literal('netlifydb_readonly')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', CreateDatabaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', CreateDatabaseBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branches',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branch/:branch_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), branch_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(
          Type.Union([Type.Literal('netlifydb_owner'), Type.Literal('netlifydb_readonly')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/branch/:branch_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), branch_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch/:branch_id/reset',
    tbValidator('param', Type.Object({ site_id: Type.String(), branch_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        role: Type.Optional(
          Type.Union([Type.Literal('netlifydb_owner'), Type.Literal('netlifydb_readonly')]),
        ),
      }),
    ),
    tbValidator('json', ResetDatabaseBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/branch/:branch_id/compute/settings',
    tbValidator('param', Type.Object({ site_id: Type.String(), branch_id: Type.String() })),
    tbValidator('json', DatabaseComputeSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/compute/settings',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/compute/settings',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', DatabaseComputeSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/compute/settings',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('query', Type.Object({ branch: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations/:name',
    tbValidator('param', Type.Object({ site_id: Type.String(), name: Type.String() })),
    tbValidator('query', Type.Object({ branch: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/migrations/:deploy_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), deploy_id: Type.String() })),
    tbValidator('json', RunDatabaseMigrationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', CreateDatabaseSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/snapshots',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/snapshot/:snapshot_id',
    tbValidator('param', Type.Object({ site_id: Type.String(), snapshot_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot/:snapshot_id/restore',
    tbValidator('param', Type.Object({ site_id: Type.String(), snapshot_id: Type.String() })),
    tbValidator('json', RestoreDatabaseSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

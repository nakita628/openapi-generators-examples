import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateDatabaseRequestSchema,
  DatabaseResponseSchema,
  CreateDatabaseBranchRequestSchema,
  DatabaseBranchResponseSchema,
  DatabaseBranchesResponseSchema,
  CreateDatabaseSnapshotRequestSchema,
  DatabaseSnapshotSchema,
  DatabaseSnapshotsResponseSchema,
  RestoreDatabaseSnapshotRequestSchema,
  DatabaseComputeSettingsRequestSchema,
  DatabaseComputeSettingsSchema,
  RunDatabaseMigrationsRequestSchema,
  ResetDatabaseBranchRequestSchema,
  ResetDatabaseBranchResponseSchema,
  ListDatabaseMigrationsResponseSchema,
  DatabaseMigrationDetailSchema,
  SplitTestSetupSchema,
  SplitTestsSchema,
  SplitTestSchema,
  ServiceInstanceSchema,
  SiteSchema,
  SiteSetupSchema,
  SubmissionSchema,
  FormSchema,
  IdentityUserSchema,
  FileSchema,
  SnippetSchema,
  DeploySchema,
  DeployFilesSchema,
  BuildSchema,
  MetadataSchema,
  DnsZoneSchema,
  SniCertificateSchema,
  AssetSchema,
  AssetSignatureSchema,
  AssetPublicSignatureSchema,
  AgentRunnerSchema,
  AgentRunnerSetupSchema,
  AgentRunnerErrorSchema,
  BuildHookSetupSchema,
  BuildHookSchema,
  DeployedBranchSchema,
  ErrorSchema,
  SiteFunctionSchema,
  DevServerSchema,
  DevServerHookSchema,
  DevServerHookSetupSchema,
  AiGatewayTokenSchema,
  ErrorResponse,
} from '../components'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    describeRoute({
      operationId: 'listSites',
      summary: 'List sites',
      tags: ['site'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SiteSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    }),
    validator(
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
    describeRoute({
      operationId: 'createSite',
      summary: 'Create a site',
      tags: ['site'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(SiteSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id',
    describeRoute({
      operationId: 'getSite',
      summary: 'Get a site',
      tags: ['site'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id',
    describeRoute({
      operationId: 'deleteSite',
      summary: 'Delete a site',
      tags: ['site'],
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:site_id',
    describeRoute({
      operationId: 'updateSite',
      summary: 'Update a site',
      tags: ['site'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
        },
        default: ErrorResponse,
      },
      description:
        "**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [updateEnvVar](#tag/environmentVariables/operation/updateEnvVar) to update a site's environment variables.",
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SiteSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ssl',
    describeRoute({
      operationId: 'showSiteTLSCertificate',
      summary: "Get a site's TLS certificate",
      tags: ['sniCertificate'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SniCertificateSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/ssl',
    describeRoute({
      operationId: 'provisionSiteTLSCertificate',
      summary: "Provision or update a site's TLS certificate",
      tags: ['sniCertificate'],
      description:
        "Provisions or updates a TLS certificate for the site.\n\n**Creating a certificate (site has no certificate):**\n- Omit certificate params to initiate Let's Encrypt provisioning\n- Provide certificate, key, and ca_certificates to upload a custom certificate\n\n**Updating a certificate (site already has a certificate):**\n- REQUIRES certificate, key, and ca_certificates to replace with a new custom certificate\n- Use POST /api/v1/sites/{site_id}/ssl/renew to renew an existing Let's Encrypt certificate",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SniCertificateSchema)),
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity. Returns errors such as: "certificate parameter is required when updating an existing certificate" (when updating without params), "No custom domain configured", or "bad dns for custom domain"',
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'getAllCertificates',
      summary: "List TLS certificates for a site's domain",
      description:
        'Returns details about the certificates associated with a domain. The site must be using the domain.',
      tags: ['sniCertificate'],
      responses: {
        '200': {
          description: 'Array of SNI Certificates',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SniCertificateSchema))),
            },
          },
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/functions',
    describeRoute({
      operationId: 'searchSiteFunctions',
      summary: "Search a site's functions",
      tags: ['function'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SiteFunctionSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/forms',
    describeRoute({
      operationId: 'listSiteForms',
      summary: "List a site's forms",
      tags: ['form'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FormSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/forms/:form_id',
    describeRoute({
      operationId: 'deleteSiteForm',
      summary: 'Delete a form',
      description: 'Deletes a form and all of its submissions.',
      tags: ['form'],
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, form_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/submissions',
    describeRoute({
      operationId: 'listSiteSubmissions',
      summary: "List a site's form submissions",
      tags: ['submission'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubmissionSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'listSiteFiles',
      summary: "List a site's files",
      tags: ['file'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets',
    describeRoute({
      operationId: 'listSiteAssets',
      summary: "List a site's assets",
      description: '_This endpoint is only available to certain sites._',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssetSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/assets',
    describeRoute({
      operationId: 'createSiteAsset',
      summary: 'Create a site asset',
      description: '_This endpoint is only available to certain sites._',
      tags: ['asset'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssetSignatureSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'getSiteAssetInfo',
      summary: 'Get a site asset',
      description: '_This endpoint is only available to certain sites._',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/assets/:asset_id',
    describeRoute({
      operationId: 'updateSiteAsset',
      summary: "Update a site asset's state",
      description: '_This endpoint is only available to certain sites._',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/assets/:asset_id',
    describeRoute({
      operationId: 'deleteSiteAsset',
      summary: 'Delete a site asset',
      description: '_This endpoint is only available to certain sites._',
      tags: ['asset'],
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id/public_signature',
    describeRoute({
      operationId: 'getSiteAssetPublicSignature',
      summary: "Get a site asset's URL",
      description:
        "Returns the URL of the asset. If the asset isn't publicly visible, returns a signed URL. _This endpoint is only available to certain sites._",
      tags: ['assetPublicSignature'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssetPublicSignatureSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/files/:file_path',
    describeRoute({
      operationId: 'getSiteFileByPathName',
      summary: 'Get a site file by path',
      tags: ['file'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, file_path: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets',
    describeRoute({
      operationId: 'listSiteSnippets',
      summary: "List a site's snippets",
      tags: ['snippet'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SnippetSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/snippets',
    describeRoute({
      operationId: 'createSiteSnippet',
      summary: 'Create a snippet',
      tags: ['snippet'],
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnippetSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SnippetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets/:snippet_id',
    describeRoute({
      operationId: 'getSiteSnippet',
      summary: 'Get a snippet',
      tags: ['snippet'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnippetSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/snippets/:snippet_id',
    describeRoute({
      operationId: 'updateSiteSnippet',
      summary: 'Update a snippet',
      tags: ['snippet'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SnippetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/snippets/:snippet_id',
    describeRoute({
      operationId: 'deleteSiteSnippet',
      summary: 'Delete a snippet',
      tags: ['snippet'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/metadata',
    describeRoute({
      operationId: 'getSiteMetadata',
      summary: "Get a site's metadata",
      tags: ['metadata'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadataSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/metadata',
    describeRoute({
      operationId: 'updateSiteMetadata',
      summary: "Update a site's metadata",
      tags: ['metadata'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MetadataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks',
    describeRoute({
      operationId: 'listSiteBuildHooks',
      summary: "List a site's build hooks",
      tags: ['buildHook'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BuildHookSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/build_hooks',
    describeRoute({
      operationId: 'createSiteBuildHook',
      summary: 'Create a build hook',
      tags: ['buildHook'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BuildHookSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(BuildHookSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks/:id',
    describeRoute({
      operationId: 'getSiteBuildHook',
      summary: 'Get a build hook',
      tags: ['buildHook'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BuildHookSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/build_hooks/:id',
    describeRoute({
      operationId: 'updateSiteBuildHook',
      summary: 'Update a build hook',
      tags: ['buildHook'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BuildHookSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/build_hooks/:id',
    describeRoute({
      operationId: 'deleteSiteBuildHook',
      summary: 'Delete a build hook',
      tags: ['buildHook'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys',
    describeRoute({
      operationId: 'listSiteDeploys',
      summary: "List a site's deploys",
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeploySchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'createSiteDeploy',
      summary: 'Create a deploy',
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploySchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(DeployFilesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys/:deploy_id',
    describeRoute({
      operationId: 'getSiteDeploy',
      summary: "Get a site's deploy",
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploySchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/deploys/:deploy_id',
    describeRoute({
      operationId: 'updateSiteDeploy',
      summary: 'Update a deploy',
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploySchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ commit_ref: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DeployFilesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/deploys/:deploy_id',
    describeRoute({
      operationId: 'deleteSiteDeploy',
      summary: "Delete a site's deploy",
      description: 'Marks a deploy for deletion.',
      tags: ['deploy'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deploy_id: Schema.String, site_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys/:deploy_id/restore',
    describeRoute({
      operationId: 'restoreSiteDeploy',
      summary: 'Restore a previous deploy',
      description: 'Publishes a previous deploy of the site.',
      tags: ['deploy'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploySchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/builds',
    describeRoute({
      operationId: 'listSiteBuilds',
      summary: "List a site's builds",
      tags: ['build'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BuildSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'createSiteBuild',
      summary: 'Start a build',
      tags: ['build'],
      description:
        "Runs a build for a site. The build will be scheduled to run at the first opportunity, but it might not start immediately if insufficient account build capacity is available.\n\nFiles for build can be uploaded as a zipped site using one of these methods:\n1. Set Content-Type to 'application/zip' and send the zip file as the raw request body\n2. Set Content-Type to 'multipart/form-data' and include the zip file in the 'zip' field\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BuildSchema)) },
          },
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'listSiteDeployedBranches',
      summary: "List a site's deployed branches",
      tags: ['deployedBranch'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeployedBranchSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/unlink_repo',
    describeRoute({
      operationId: 'unlinkSiteRepo',
      summary: "Unlink a site's repository",
      tags: ['site'],
      description:
        "[Beta] Unlinks the repo from the site.\n\nThis action will also:\n- Delete associated deploy keys\n- Delete outgoing webhooks for the repo\n- Delete the site's build hooks",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
        },
        '404': { description: 'Site not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/enable',
    describeRoute({
      operationId: 'enableSite',
      summary: 'Enable a site',
      tags: ['site'],
      description:
        'Re-enables a site that was previously disabled by the user. Sites that were disabled for usage exceeded or marked as spam cannot be re-enabled via this endpoint.',
      responses: {
        '204': { description: 'No content' },
        '422': {
          description: 'Cannot enable this site',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/disable',
    describeRoute({
      operationId: 'disableSite',
      summary: 'Disable a site',
      tags: ['site'],
      description:
        'Disables a site, preventing it from serving content. The site can be re-enabled later using the enable endpoint.',
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dns',
    describeRoute({
      operationId: 'getDNSForSite',
      summary: "Get a site's DNS configuration",
      tags: ['dnsZone'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DnsZoneSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/dns',
    describeRoute({
      operationId: 'configureDNSForSite',
      summary: "Configure a site's DNS",
      description:
        "Creates any missing DNS zones and records for the site's custom domain and domain aliases. This usually runs automatically when the custom domain is set.",
      tags: ['dnsZone'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DnsZoneSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/rollback',
    describeRoute({
      operationId: 'rollbackSiteDeploy',
      summary: "Roll back a site's production deploy",
      description:
        'Rolls back the production deploy to the deploy referenced by its `rollback_id`. Does nothing if the current production deploy has no `rollback_id`.',
      tags: ['deploy'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/agent_runners',
    describeRoute({
      operationId: 'createSiteAgentRunner',
      summary: 'Start an agent run on a site',
      tags: ['agentRunner'],
      description: 'Starts an agent run on the site.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentRunnerSchema)) },
          },
        },
        '400': {
          description: '`prompt_required` or `invalid_request`.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentRunnerErrorSchema)),
            },
          },
        },
        '403': {
          description: '`plan_not_eligible` or `ai_credit_limit_disabled`.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentRunnerErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "The site or deploy wasn't found (`deploy_not_found`), the deploy's files are no longer available (`deploy_zip_unavailable`), or agent runners aren't enabled for the site.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentRunnerErrorSchema)),
            },
          },
        },
        '422': {
          description: '`deploy_zip_unavailable`.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentRunnerErrorSchema)),
            },
          },
        },
        '429': {
          description:
            '`concurrency_limit_reached`, `ai_credit_limit_exceeded` or `ai_credit_limit_reached`.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentRunnerErrorSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AgentRunnerSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/service-instances',
    describeRoute({
      operationId: 'listServiceInstancesForSite',
      summary: "List a site's add-on instances",
      tags: ['serviceInstance'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ServiceInstanceSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/services/:addon/instances',
    describeRoute({
      operationId: 'createServiceInstance',
      summary: 'Create an add-on instance',
      tags: ['serviceInstance'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceInstanceSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, addon: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    describeRoute({
      operationId: 'showServiceInstance',
      summary: 'Get an add-on instance',
      tags: ['serviceInstance'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceInstanceSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    describeRoute({
      operationId: 'updateServiceInstance',
      summary: 'Update an add-on instance',
      tags: ['serviceInstance'],
      responses: { '204': { description: 'No Content' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    describeRoute({
      operationId: 'deleteServiceInstance',
      summary: 'Delete an add-on instance',
      tags: ['serviceInstance'],
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/identity/:identity_id/users/:user_id',
    describeRoute({
      operationId: 'getIdentityUser',
      summary: 'Get an Identity user',
      description:
        "Returns one Identity user by ID. Agent runner tokens receive only the user's ID, email, confirmation, invitation, sign-in, password-reset and email-change timestamps, and the `provider` and `roles` fields of `app_metadata`.",
      tags: ['identityUser'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdentityUserSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'lookupIdentityUser',
      summary: 'Look up an Identity user by email',
      description:
        'Returns the one Identity user with this exact email. Matching ignores case and trailing spaces. Partial matches and pagination are not supported, and an unknown email returns 404. Agent runner tokens receive the same restricted fields as `getIdentityUser`.',
      tags: ['identityUser'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdentityUserSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, identity_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits',
    describeRoute({
      operationId: 'getSplitTests',
      summary: "List a site's split tests",
      tags: ['splitTest'],
      responses: {
        '200': {
          description: 'split_tests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SplitTestsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits',
    describeRoute({
      operationId: 'createSplitTest',
      summary: 'Create a split test',
      tags: ['splitTest'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SplitTestSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SplitTestSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits/:split_test_id',
    describeRoute({
      operationId: 'getSplitTest',
      summary: 'Get a split test',
      tags: ['splitTest'],
      responses: {
        '200': {
          description: 'split_test',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SplitTestSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/traffic_splits/:split_test_id',
    describeRoute({
      operationId: 'updateSplitTest',
      summary: 'Update a split test',
      tags: ['splitTest'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SplitTestSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SplitTestSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/publish',
    describeRoute({
      operationId: 'enableSplitTest',
      summary: 'Publish a split test',
      tags: ['splitTest'],
      responses: { '204': { description: 'enable' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/unpublish',
    describeRoute({
      operationId: 'disableSplitTest',
      summary: 'Unpublish a split test',
      tags: ['splitTest'],
      responses: { '204': { description: 'disabled' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers',
    describeRoute({
      operationId: 'listSiteDevServers',
      summary: "List a site's dev servers",
      tags: ['devServer'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DevServerSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'createSiteDevServer',
      summary: 'Start a dev server',
      tags: ['devServer'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DevServerSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_servers',
    describeRoute({
      operationId: 'deleteSiteDevServers',
      summary: "Stop a branch's dev servers",
      description: 'Stops all dev servers for a branch. Stopping happens in the background.',
      tags: ['devServer'],
      responses: {
        '202': {
          description:
            "Accepted. The response has no body. The branch's active dev servers are set to `stopping` before this returns and shut down in the background. Poll `getSiteDevServer` (`GET /sites/{site_id}/dev_servers/{dev_server_id}`) or `listSiteDevServers` (`GET /sites/{site_id}/dev_servers`) until `state` is `done` (or `error`).",
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers/:dev_server_id',
    describeRoute({
      operationId: 'getSiteDevServer',
      summary: 'Get a dev server',
      tags: ['devServer'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DevServerSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, dev_server_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers/:dev_server_id/state',
    describeRoute({
      operationId: 'updateDevServerState',
      summary: "Update a dev server's state",
      tags: ['devServer'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DevServerSchema)) },
          },
        },
        '409': { description: 'Conflict' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, dev_server_id: Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      operationId: 'listSiteDevServerHooks',
      summary: "List a site's dev server hooks",
      tags: ['devServerHook'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DevServerHookSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_server_hooks',
    describeRoute({
      operationId: 'createSiteDevServerHook',
      summary: 'Create a dev server hook',
      tags: ['devServerHook'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DevServerHookSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DevServerHookSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks/:id',
    describeRoute({
      operationId: 'getSiteDevServerHook',
      summary: 'Get a dev server hook',
      tags: ['devServerHook'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DevServerHookSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/dev_server_hooks/:id',
    describeRoute({
      operationId: 'updateSiteDevServerHook',
      summary: 'Update a dev server hook',
      tags: ['devServerHook'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(DevServerHookSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_server_hooks/:id',
    describeRoute({
      operationId: 'deleteSiteDevServerHook',
      summary: 'Delete a dev server hook',
      tags: ['devServerHook'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ai-gateway/token',
    describeRoute({
      operationId: 'getAIGatewayToken',
      summary: "Get a site's AI Gateway token",
      tags: ['aiGateway'],
      responses: {
        '200': {
          description: 'AI Gateway token for the site',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AiGatewayTokenSchema)),
            },
          },
        },
        '404': { description: 'AI Gateway not available for this site' },
        default: ErrorResponse,
      },
      description: 'Returns an AI Gateway token for a specific site',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database',
    describeRoute({
      operationId: 'getSiteDatabase',
      summary: 'Get a site database',
      tags: ['database'],
      description: 'Returns the database connection string for the specified site.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseResponseSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'createSiteDatabase',
      summary: 'Create a site database',
      tags: ['database'],
      description:
        "Creates a new database for the specified site. If a database already exists, returns the existing connection string. The database region defaults to the site's functions region if not specified.",
      responses: {
        '200': {
          description: 'Database already exists',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseResponseSchema)),
            },
          },
        },
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseResponseSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateDatabaseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database',
    describeRoute({
      operationId: 'deleteSiteDatabase',
      summary: 'Delete a site database',
      tags: ['database'],
      description:
        'Deletes the database and all associated branches and snapshots for the specified site.',
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch',
    describeRoute({
      operationId: 'createSiteDatabaseBranch',
      summary: 'Create a database branch',
      tags: ['database'],
      description:
        'Creates a new database branch. If a branch already exists for the specified branch ID, returns the existing connection string.',
      responses: {
        '200': {
          description: 'Branch already exists',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseBranchResponseSchema)),
            },
          },
        },
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseBranchResponseSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateDatabaseBranchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branches',
    describeRoute({
      operationId: 'listSiteDatabaseBranches',
      summary: 'List database branches',
      tags: ['database'],
      description: "Returns all branches for the site's database with compute status and metadata.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseBranchesResponseSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branch/:branch_id',
    describeRoute({
      operationId: 'getSiteDatabaseBranch',
      summary: 'Get a database branch',
      tags: ['database'],
      description: 'Returns the database branch connection string for a specific branch.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseBranchResponseSchema)),
            },
          },
        },
        '404': { description: 'Branch not found' },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      operationId: 'deleteSiteDatabaseBranch',
      summary: 'Delete a database branch',
      tags: ['database'],
      description: 'Deletes a database branch.',
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch/:branch_id/reset',
    describeRoute({
      operationId: 'resetSiteDatabaseBranch',
      summary: 'Reset a database branch',
      tags: ['database'],
      description:
        'Resets a non-production database branch by re-forking it from a source branch (defaults to the production branch). If the target branch is already in sync with the source, returns the existing connection string without performing a reset, unless `force=true` is passed. The production branch cannot be reset.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResetDatabaseBranchResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request — for example, the target is the production branch or the source branch is the same as the target.',
        },
        '404': { description: 'Database or branch not found' },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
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
          role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ResetDatabaseBranchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/branch/:branch_id/compute/settings',
    describeRoute({
      operationId: 'setSiteDatabaseBranchComputeSettings',
      summary: "Set a database branch's compute settings",
      tags: ['database'],
      description:
        'Sets compute settings for a specific database branch, overriding project-level settings. Requires a Pro or higher plan.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseComputeSettingsSchema)),
            },
          },
        },
        '403': { description: 'Compute customization requires a Pro or higher plan' },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatabaseComputeSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/compute/settings',
    describeRoute({
      operationId: 'getSiteDatabaseComputeSettings',
      summary: 'Get database compute settings',
      tags: ['database'],
      description:
        'Returns the project-level compute settings for the database. Returns effective settings (custom or tier defaults). Requires a Pro or higher plan.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseComputeSettingsSchema)),
            },
          },
        },
        '403': { description: 'Compute customization requires a Pro or higher plan' },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/compute/settings',
    describeRoute({
      operationId: 'setSiteDatabaseComputeSettings',
      summary: 'Set database compute settings',
      tags: ['database'],
      description:
        'Sets project-level compute settings for the database. Applied to new branches. Can be overridden per-branch. Requires a Pro or higher plan.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseComputeSettingsSchema)),
            },
          },
        },
        '403': { description: 'Compute customization requires a Pro or higher plan' },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DatabaseComputeSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/compute/settings',
    describeRoute({
      operationId: 'clearSiteDatabaseComputeSettings',
      summary: 'Reset database compute settings to defaults',
      tags: ['database'],
      description:
        'Resets project-level compute settings to tier defaults. Requires a Pro or higher plan.',
      responses: {
        '204': { description: 'Cleared' },
        '403': { description: 'Compute customization requires a Pro or higher plan' },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations',
    describeRoute({
      operationId: 'listSiteDatabaseMigrations',
      summary: 'List database migrations',
      tags: ['database'],
      description:
        'Returns the list of migrations available for the specified branch, indicating which ones have been applied to the database.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDatabaseMigrationsResponseSchema)),
            },
          },
        },
        '404': { description: 'Database or branch not found' },
        '423': { description: 'Database is disabled' },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations/:name',
    describeRoute({
      operationId: 'getSiteDatabaseMigration',
      summary: 'Get a database migration',
      tags: ['database'],
      description: 'Returns the contents of a named migration for the specified branch.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseMigrationDetailSchema)),
            },
          },
        },
        '404': { description: 'Migration, database, or branch not found' },
        '423': { description: 'Database is disabled' },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, name: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/migrations/:deploy_id',
    describeRoute({
      operationId: 'runSiteDatabaseMigrations',
      summary: 'Run database migrations for a deploy',
      tags: ['database'],
      description:
        'Runs database migrations for the specified deploy. Finds the deploy and determines the appropriate branch.',
      responses: {
        '200': { description: 'OK' },
        '409': {
          description: 'Migration conflict - migration modified or removed after being applied',
        },
        '422': { description: 'Migration validation failed' },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RunDatabaseMigrationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot',
    describeRoute({
      operationId: 'createSiteDatabaseSnapshot',
      summary: 'Create a database snapshot',
      tags: ['database'],
      description:
        'Creates a point-in-time snapshot of a database branch. Defaults to the production branch if no branch name is specified.',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseSnapshotSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateDatabaseSnapshotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/snapshots',
    describeRoute({
      operationId: 'listSiteDatabaseSnapshots',
      summary: 'List database snapshots',
      tags: ['database'],
      description: "Returns all snapshots for the site's database.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseSnapshotsResponseSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/snapshot/:snapshot_id',
    describeRoute({
      operationId: 'deleteSiteDatabaseSnapshot',
      summary: 'Delete a database snapshot',
      tags: ['database'],
      description: 'Deletes a database snapshot.',
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snapshot_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot/:snapshot_id/restore',
    describeRoute({
      operationId: 'restoreSiteDatabaseSnapshot',
      summary: 'Restore a database snapshot',
      tags: ['database'],
      description:
        'Restores a snapshot to a database branch. Defaults to the production branch if no branch_name is specified.',
      responses: { '200': { description: 'OK' }, default: ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snapshot_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RestoreDatabaseSnapshotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

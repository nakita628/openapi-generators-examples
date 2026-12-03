import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  LicenseGetLicenseInformationSchema,
  LicenseTypesLicenseTypeSchema,
  LicenseTypesLicenseSchema,
  LicensePost200Response,
} from '../components'

export const licenseHandler = new Hono()
  .get(
    '/_license',
    describeRoute({
      tags: ['license'],
      summary: 'Get license information',
      description:
        'Get information about your Elastic license including its type, its status, when it was issued, and when it expires.\n\n>info\n> If the master node is generating a new cluster state, the get license API may return a `404 Not Found` response.\n> If you receive an unexpected 404 response after cluster startup, wait a short period and retry the request.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'license-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ license: LicenseGetLicenseInformationSchema }),
                ),
              ),
              examples: {
                GetLicenseResponseExample1: {
                  description: 'A successful response from `GET /_license`.',
                  value:
                    '{\n  "license" : {\n    "status" : "active",\n    "uid" : "cbff45e7-c553-41f7-ae4f-9205eabd80xx",\n    "type" : "trial",\n    "issue_date" : "2018-10-20T22:05:12.332Z",\n    "issue_date_in_millis" : 1540073112332,\n    "expiry_date" : "2018-11-19T22:05:12.332Z",\n    "expiry_date_in_millis" : 1542665112332,\n    "max_nodes" : 1000,\n    "max_resource_units" : null,\n    "issued_to" : "test",\n    "issuer" : "elasticsearch",\n    "start_date_in_millis" : -1\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept_enterprise: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          local: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_license',
    describeRoute({
      tags: ['license'],
      summary: 'Update the license',
      description:
        'You can update your license at runtime without shutting down your nodes.\nLicense updates take effect immediately.\nIf the license you are installing does not support all of the features that were available with your previous license, however, you are notified in the response.\nYou must then re-submit the API request with the acknowledge parameter set to true.\n\nNOTE: If Elasticsearch security features are enabled and you are installing a gold or higher license, you must enable TLS on the transport networking layer before you install the license.\nIf the operator privileges feature is enabled, only operator users can use this API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'license-post',
      responses: { '200': LicensePost200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          license: Schema.optionalKey(LicenseTypesLicenseSchema),
          licenses: Schema.optionalKey(
            Schema.Array(LicenseTypesLicenseSchema).annotate({
              description:
                'A sequence of one or more JSON documents containing the license information.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_license',
    describeRoute({
      tags: ['license'],
      summary: 'Update the license',
      description:
        'You can update your license at runtime without shutting down your nodes.\nLicense updates take effect immediately.\nIf the license you are installing does not support all of the features that were available with your previous license, however, you are notified in the response.\nYou must then re-submit the API request with the acknowledge parameter set to true.\n\nNOTE: If Elasticsearch security features are enabled and you are installing a gold or higher license, you must enable TLS on the transport networking layer before you install the license.\nIf the operator privileges feature is enabled, only operator users can use this API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'license-post-1',
      responses: { '200': LicensePost200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          license: Schema.optionalKey(LicenseTypesLicenseSchema),
          licenses: Schema.optionalKey(
            Schema.Array(LicenseTypesLicenseSchema).annotate({
              description:
                'A sequence of one or more JSON documents containing the license information.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_license',
    describeRoute({
      tags: ['license'],
      summary: 'Delete the license',
      description:
        'When the license expires, your subscription level reverts to Basic.\n\nIf the operator privileges feature is enabled, only operator users can use this API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'About managing your license',
        url: 'https://www.elastic.co/docs/deploy-manage/license/manage-your-license-in-self-managed-cluster',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/delete-license.html',
      },
      operationId: 'license-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_license/basic_status',
    describeRoute({
      tags: ['license'],
      summary: 'Get the basic license status',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'license-get-basic-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ eligible_to_start_basic: Schema.Boolean }),
                ),
              ),
              examples: {
                GetBasicLicenseStatusResponseExample1: {
                  description: 'A successful response from `GET /_license/basic_status`.',
                  value: '{\n  "eligible_to_start_basic": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_license/trial_status',
    describeRoute({
      tags: ['license'],
      summary: 'Get the trial status',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'license-get-trial-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ eligible_to_start_trial: Schema.Boolean }),
                ),
              ),
              examples: {
                GetTrialLicenseStatusResponseExample1: {
                  description: 'A successful response from `GET /_license/trial_status`.',
                  value: '{\n  "eligible_to_start_trial": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_license/start_basic',
    describeRoute({
      tags: ['license'],
      summary: 'Start a basic license',
      description:
        'Start an indefinite basic license, which gives access to all the basic features.\n\nNOTE: In order to start a basic license, you must not currently have a basic license.\n\nIf the basic license does not support all of the features that are available with your current license, however, you are notified in the response.\nYou must then re-submit the API request with the `acknowledge` parameter set to `true`.\n\nTo check the status of your basic license, use the get basic license API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'license-post-start-basic',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    acknowledged: Schema.Boolean,
                    basic_was_started: Schema.Boolean,
                    error_message: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(LicenseTypesLicenseTypeSchema),
                    acknowledge: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Union([Schema.String, Schema.Array(Schema.String)]),
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                StartBasicLicenseResponseExample1: {
                  description:
                    'A successful response from `POST /_license/start_basic?acknowledge=true`. If you currently have a license with more features than a basic license and you start a basic license, you must pass the acknowledge parameter.',
                  value: '{\n  "basic_was_started": true,\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_license/start_trial',
    describeRoute({
      tags: ['license'],
      summary: 'Start a trial',
      description:
        'Start a 30-day trial, which gives access to all subscription features.\n\nNOTE: You are allowed to start a trial only if your cluster has not already activated a trial for the current major product version.\nFor example, if you have already activated a trial for v8.0, you cannot start a new trial until v9.0. You can, however, request an extended trial at https://www.elastic.co/trialextension.\n\nTo check the status of your trial, use the get trial status API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'license-post-start-trial',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    acknowledged: Schema.Boolean,
                    error_message: Schema.optionalKey(Schema.String),
                    trial_was_started: Schema.Boolean,
                    type: Schema.optionalKey(LicenseTypesLicenseTypeSchema),
                  }),
                ),
              ),
              examples: {
                StartTrialLicenseResponseExample1: {
                  description:
                    'A successful response from `POST /_license/start_trial?acknowledge=true`.',
                  value: '{\n  "trial_was_started": true,\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('trial'))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

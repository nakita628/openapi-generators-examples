import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  LicenseGetLicenseInformationSchema,
  LicenseTypesLicenseTypeSchema,
  LicenseTypesLicenseSchema,
  LicensePost200Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(Type.Object({ license: LicenseGetLicenseInformationSchema })),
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
      toStandardSchemaV1(
        Type.Object({
          accept_enterprise: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          local: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
      toStandardSchemaV1(
        Type.Object({
          acknowledge: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          license: Type.Optional(LicenseTypesLicenseSchema),
          licenses: Type.Optional(
            Type.Array(LicenseTypesLicenseSchema, {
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
      toStandardSchemaV1(
        Type.Object({
          acknowledge: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          license: Type.Optional(LicenseTypesLicenseSchema),
          licenses: Type.Optional(
            Type.Array(LicenseTypesLicenseSchema, {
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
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
                toStandardSchemaV1(Type.Object({ eligible_to_start_basic: Type.Boolean() })),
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
                toStandardSchemaV1(Type.Object({ eligible_to_start_trial: Type.Boolean() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    acknowledged: Type.Boolean(),
                    basic_was_started: Type.Boolean(),
                    error_message: Type.Optional(Type.String()),
                    type: Type.Optional(LicenseTypesLicenseTypeSchema),
                    acknowledge: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Union([Type.String(), Type.Array(Type.String())]),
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
      toStandardSchemaV1(
        Type.Object({
          acknowledge: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    acknowledged: Type.Boolean(),
                    error_message: Type.Optional(Type.String()),
                    trial_was_started: Type.Boolean(),
                    type: Type.Optional(LicenseTypesLicenseTypeSchema),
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
      toStandardSchemaV1(
        Type.Object({
          acknowledge: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          type: Type.Optional(Type.String({ default: 'trial' })),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

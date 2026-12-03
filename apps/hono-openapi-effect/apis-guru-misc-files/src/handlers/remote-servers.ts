import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { RemoteServerConfigurationFileEntitySchema, RemoteServerEntitySchema } from '../components'

export const remoteServersHandler = new Hono()
  .get(
    '/remote_servers',
    describeRoute({
      description: 'List Remote Servers',
      operationId: 'GetRemoteServers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RemoteServerEntitySchema))),
            },
          },
          description: 'A list of RemoteServers objects.',
          'x-ms-summary': 'A list of RemoteServers objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List Remote Servers',
      tags: ['remote_servers'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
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
    '/remote_servers',
    describeRoute({
      description: 'Create Remote Server',
      operationId: 'PostRemoteServers',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoteServerEntitySchema)),
            },
          },
          description: 'The RemoteServers object.',
          'x-ms-summary': 'The RemoteServers object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create Remote Server',
      tags: ['remote_servers'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aws_access_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'AWS Access Key.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          aws_secret_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'AWS secret key.' }),
          ),
          azure_blob_storage_access_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Azure Blob Storage secret key.' }),
          ),
          azure_blob_storage_account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure Blob Storage Account name',
              jsonSchemaExamples: ['storage-account-name'],
            }),
          ),
          azure_blob_storage_container: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure Blob Storage Container name',
              jsonSchemaExamples: ['container-name'],
            }),
          ),
          azure_blob_storage_sas_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Shared Access Signature (SAS) token',
              jsonSchemaExamples: ['storage-sas-token'],
            }),
          ),
          azure_files_storage_access_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Azure File Storage access key.' }),
          ),
          azure_files_storage_account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure File Storage Account name',
              jsonSchemaExamples: ['storage-account-name'],
            }),
          ),
          azure_files_storage_sas_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Shared Access Signature (SAS) token',
              jsonSchemaExamples: ['storage-sas-token'],
            }),
          ),
          azure_files_storage_share_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure File Storage Share name',
              jsonSchemaExamples: ['share-name'],
            }),
          ),
          backblaze_b2_application_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Backblaze B2 Cloud Storage applicationKey.' }),
          ),
          backblaze_b2_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Backblaze B2 Cloud Storage Bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          backblaze_b2_key_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Backblaze B2 Cloud Storage keyID.' }),
          ),
          backblaze_b2_s3_endpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Backblaze B2 Cloud Storage S3 Endpoint',
              jsonSchemaExamples: ['s3.us-west-001.backblazeb2.com'],
            }),
          ),
          enable_dedicated_ips: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description: '`true` if remote server only accepts connections from dedicated IPs',
                jsonSchemaExamples: [true],
              }),
          ),
          filebase_access_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filebase Access Key.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          filebase_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filebase Bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          filebase_secret_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filebase secret key' }),
          ),
          files_agent_permission_set: Schema.optionalKey(
            Schema.Literals(['read_write', 'read_only', 'write_only']).annotate({
              description:
                'Local permissions for files agent. read_only, write_only, or read_write',
              jsonSchemaExamples: ['read_write'],
            }),
          ),
          files_agent_root: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Agent local root path',
              jsonSchemaExamples: ['example'],
            }),
          ),
          google_cloud_storage_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Google Cloud Storage bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          google_cloud_storage_credentials_json: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
            }),
          ),
          google_cloud_storage_project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Google Cloud Project ID',
              jsonSchemaExamples: ['my-project'],
            }),
          ),
          hostname: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Hostname or IP address',
              jsonSchemaExamples: ['remote-server.com'],
            }),
          ),
          max_connections: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
                jsonSchemaExamples: [1],
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal name for your reference',
              jsonSchemaExamples: ['My Remote server'],
            }),
          ),
          one_drive_account_type: Schema.optionalKey(
            Schema.Literals(['personal', 'business_other']).annotate({
              description: 'Either personal or business_other account types',
              jsonSchemaExamples: ['personal'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password if needed.' }),
          ),
          pin_to_site_region: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
                jsonSchemaExamples: [true],
              }),
          ),
          port: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'Port for remote server.  Not needed for S3.',
                jsonSchemaExamples: [1],
              }),
          ),
          private_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Private key if needed.' }),
          ),
          private_key_passphrase: Schema.optionalKey(
            Schema.String.annotate({ description: 'Passphrase for private key if needed.' }),
          ),
          rackspace_api_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rackspace API key from the Rackspace Cloud Control Panel.',
            }),
          ),
          rackspace_container: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the container (top level directory) where files will sync.',
              jsonSchemaExamples: ['my-container'],
            }),
          ),
          rackspace_region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
              jsonSchemaExamples: ['dfw'],
            }),
          ),
          rackspace_username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
              jsonSchemaExamples: ['rackspaceuser'],
            }),
          ),
          reset_authentication: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Reset authenticated account' }),
          ),
          s3_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3 bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          s3_compatible_access_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3-compatible Access Key.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          s3_compatible_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3-compatible Bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          s3_compatible_endpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3-compatible endpoint',
              jsonSchemaExamples: ['mys3platform.com'],
            }),
          ),
          s3_compatible_region: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3-compatible endpoint',
              jsonSchemaExamples: ['us-east-1'],
            }),
          ),
          s3_compatible_secret_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'S3-compatible secret key' }),
          ),
          s3_region: Schema.optionalKey(
            Schema.String.annotate({ description: 'S3 region', jsonSchemaExamples: ['us-east-1'] }),
          ),
          server_certificate: Schema.optionalKey(
            Schema.Literals(['require_match', 'allow_any']).annotate({
              description: 'Remote server certificate',
              jsonSchemaExamples: ['require_match'],
            }),
          ),
          server_host_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
              jsonSchemaExamples: ['[public key]'],
            }),
          ),
          server_type: Schema.optionalKey(
            Schema.Literals([
              'ftp',
              'sftp',
              's3',
              'google_cloud_storage',
              'webdav',
              'wasabi',
              'backblaze_b2',
              'one_drive',
              'rackspace',
              'box',
              'dropbox',
              'google_drive',
              'azure',
              'sharepoint',
              's3_compatible',
              'azure_files',
              'files_agent',
              'filebase',
            ]).annotate({ description: 'Remote server type.', jsonSchemaExamples: ['s3'] }),
          ),
          ssl: Schema.optionalKey(
            Schema.Literals(['if_available', 'require', 'require_implicit', 'never']).annotate({
              description: 'Should we require SSL?',
              jsonSchemaExamples: ['if_available'],
            }),
          ),
          ssl_certificate: Schema.optionalKey(
            Schema.String.annotate({ description: 'SSL client certificate.' }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Remote server username.  Not needed for S3 buckets.',
              jsonSchemaExamples: ['user'],
            }),
          ),
          wasabi_access_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Wasabi access key.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          wasabi_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Wasabi Bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          wasabi_region: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Wasabi region',
              jsonSchemaExamples: ['us-west-1'],
            }),
          ),
          wasabi_secret_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Wasabi secret key.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/remote_servers/:id',
    describeRoute({
      description: 'Show Remote Server',
      operationId: 'GetRemoteServersId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoteServerEntitySchema)),
            },
          },
          description: 'The RemoteServers object.',
          'x-ms-summary': 'The RemoteServers object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Show Remote Server',
      tags: ['remote_servers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/remote_servers/:id',
    describeRoute({
      description: 'Delete Remote Server',
      operationId: 'DeleteRemoteServersId',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Delete Remote Server',
      tags: ['remote_servers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/remote_servers/:id',
    describeRoute({
      description: 'Update Remote Server',
      operationId: 'PatchRemoteServersId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoteServerEntitySchema)),
            },
          },
          description: 'The RemoteServers object.',
          'x-ms-summary': 'The RemoteServers object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Update Remote Server',
      tags: ['remote_servers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aws_access_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'AWS Access Key.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          aws_secret_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'AWS secret key.' }),
          ),
          azure_blob_storage_access_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Azure Blob Storage secret key.' }),
          ),
          azure_blob_storage_account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure Blob Storage Account name',
              jsonSchemaExamples: ['storage-account-name'],
            }),
          ),
          azure_blob_storage_container: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure Blob Storage Container name',
              jsonSchemaExamples: ['container-name'],
            }),
          ),
          azure_blob_storage_sas_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Shared Access Signature (SAS) token',
              jsonSchemaExamples: ['storage-sas-token'],
            }),
          ),
          azure_files_storage_access_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Azure File Storage access key.' }),
          ),
          azure_files_storage_account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure File Storage Account name',
              jsonSchemaExamples: ['storage-account-name'],
            }),
          ),
          azure_files_storage_sas_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Shared Access Signature (SAS) token',
              jsonSchemaExamples: ['storage-sas-token'],
            }),
          ),
          azure_files_storage_share_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure File Storage Share name',
              jsonSchemaExamples: ['share-name'],
            }),
          ),
          backblaze_b2_application_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Backblaze B2 Cloud Storage applicationKey.' }),
          ),
          backblaze_b2_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Backblaze B2 Cloud Storage Bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          backblaze_b2_key_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Backblaze B2 Cloud Storage keyID.' }),
          ),
          backblaze_b2_s3_endpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Backblaze B2 Cloud Storage S3 Endpoint',
              jsonSchemaExamples: ['s3.us-west-001.backblazeb2.com'],
            }),
          ),
          enable_dedicated_ips: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description: '`true` if remote server only accepts connections from dedicated IPs',
                jsonSchemaExamples: [true],
              }),
          ),
          filebase_access_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filebase Access Key.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          filebase_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filebase Bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          filebase_secret_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filebase secret key' }),
          ),
          files_agent_permission_set: Schema.optionalKey(
            Schema.Literals(['read_write', 'read_only', 'write_only']).annotate({
              description:
                'Local permissions for files agent. read_only, write_only, or read_write',
              jsonSchemaExamples: ['read_write'],
            }),
          ),
          files_agent_root: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Agent local root path',
              jsonSchemaExamples: ['example'],
            }),
          ),
          google_cloud_storage_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Google Cloud Storage bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          google_cloud_storage_credentials_json: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
            }),
          ),
          google_cloud_storage_project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Google Cloud Project ID',
              jsonSchemaExamples: ['my-project'],
            }),
          ),
          hostname: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Hostname or IP address',
              jsonSchemaExamples: ['remote-server.com'],
            }),
          ),
          max_connections: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
                jsonSchemaExamples: [1],
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal name for your reference',
              jsonSchemaExamples: ['My Remote server'],
            }),
          ),
          one_drive_account_type: Schema.optionalKey(
            Schema.Literals(['personal', 'business_other']).annotate({
              description: 'Either personal or business_other account types',
              jsonSchemaExamples: ['personal'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password if needed.' }),
          ),
          pin_to_site_region: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
                jsonSchemaExamples: [true],
              }),
          ),
          port: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'Port for remote server.  Not needed for S3.',
                jsonSchemaExamples: [1],
              }),
          ),
          private_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Private key if needed.' }),
          ),
          private_key_passphrase: Schema.optionalKey(
            Schema.String.annotate({ description: 'Passphrase for private key if needed.' }),
          ),
          rackspace_api_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rackspace API key from the Rackspace Cloud Control Panel.',
            }),
          ),
          rackspace_container: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the container (top level directory) where files will sync.',
              jsonSchemaExamples: ['my-container'],
            }),
          ),
          rackspace_region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
              jsonSchemaExamples: ['dfw'],
            }),
          ),
          rackspace_username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
              jsonSchemaExamples: ['rackspaceuser'],
            }),
          ),
          reset_authentication: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Reset authenticated account' }),
          ),
          s3_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3 bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          s3_compatible_access_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3-compatible Access Key.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          s3_compatible_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3-compatible Bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          s3_compatible_endpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3-compatible endpoint',
              jsonSchemaExamples: ['mys3platform.com'],
            }),
          ),
          s3_compatible_region: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3-compatible endpoint',
              jsonSchemaExamples: ['us-east-1'],
            }),
          ),
          s3_compatible_secret_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'S3-compatible secret key' }),
          ),
          s3_region: Schema.optionalKey(
            Schema.String.annotate({ description: 'S3 region', jsonSchemaExamples: ['us-east-1'] }),
          ),
          server_certificate: Schema.optionalKey(
            Schema.Literals(['require_match', 'allow_any']).annotate({
              description: 'Remote server certificate',
              jsonSchemaExamples: ['require_match'],
            }),
          ),
          server_host_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
              jsonSchemaExamples: ['[public key]'],
            }),
          ),
          server_type: Schema.optionalKey(
            Schema.Literals([
              'ftp',
              'sftp',
              's3',
              'google_cloud_storage',
              'webdav',
              'wasabi',
              'backblaze_b2',
              'one_drive',
              'rackspace',
              'box',
              'dropbox',
              'google_drive',
              'azure',
              'sharepoint',
              's3_compatible',
              'azure_files',
              'files_agent',
              'filebase',
            ]).annotate({ description: 'Remote server type.', jsonSchemaExamples: ['s3'] }),
          ),
          ssl: Schema.optionalKey(
            Schema.Literals(['if_available', 'require', 'require_implicit', 'never']).annotate({
              description: 'Should we require SSL?',
              jsonSchemaExamples: ['if_available'],
            }),
          ),
          ssl_certificate: Schema.optionalKey(
            Schema.String.annotate({ description: 'SSL client certificate.' }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Remote server username.  Not needed for S3 buckets.',
              jsonSchemaExamples: ['user'],
            }),
          ),
          wasabi_access_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Wasabi access key.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          wasabi_bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Wasabi Bucket name',
              jsonSchemaExamples: ['my-bucket'],
            }),
          ),
          wasabi_region: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Wasabi region',
              jsonSchemaExamples: ['us-west-1'],
            }),
          ),
          wasabi_secret_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Wasabi secret key.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/remote_servers/:id/configuration_file',
    describeRoute({
      description:
        'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
      operationId: 'GetRemoteServersIdConfigurationFile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RemoteServerConfigurationFileEntitySchema),
              ),
            },
          },
          description: 'The RemoteServers object.',
          'x-ms-summary': 'The RemoteServers object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary:
        'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
      tags: ['remote_servers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/remote_servers/:id/configuration_file',
    describeRoute({
      description:
        'Post local changes, check in, and download configuration file (used by some Remote Server integrations, such as the Files.com Agent)',
      operationId: 'PostRemoteServersIdConfigurationFile',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RemoteServerConfigurationFileEntitySchema),
              ),
            },
          },
          description: 'The RemoteServers object.',
          'x-ms-summary': 'The RemoteServers object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary:
        'Post local changes, check in, and download configuration file (used by some Remote Server integrations, such as the Files.com Agent)',
      tags: ['remote_servers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Files Agent API Token',
              jsonSchemaExamples: ['example'],
            }),
          ),
          config_version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'agent config version',
              jsonSchemaExamples: ['example'],
            }),
          ),
          hostname: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example'] })),
          permission_set: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['full'] }),
          ),
          port: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description: 'Incoming port for files agent connections',
                jsonSchemaExamples: [1],
              }),
          ),
          private_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'private key', jsonSchemaExamples: ['example'] }),
          ),
          public_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'public key', jsonSchemaExamples: ['example'] }),
          ),
          root: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Agent local root path',
              jsonSchemaExamples: ['example'],
            }),
          ),
          server_host_key: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['example'] }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'either running or shutdown',
              jsonSchemaExamples: ['example'],
            }),
          ),
          subdomain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['example'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { RemoteServerConfigurationFileEntitySchema, RemoteServerEntitySchema } from '../components'

export const remoteServersHandler = new Hono()
  .get(
    '/remote_servers',
    describeRoute({
      description: 'List Remote Servers',
      operationId: 'GetRemoteServers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(RemoteServerEntitySchema)) } },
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
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
          content: { 'application/json': { schema: resolver(RemoteServerEntitySchema) } },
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
      v.partial(
        v.object({
          aws_access_key: v.pipe(
            v.string(),
            v.description('AWS Access Key.'),
            v.metadata({ examples: ['example'] }),
          ),
          aws_secret_key: v.pipe(v.string(), v.description('AWS secret key.')),
          azure_blob_storage_access_key: v.pipe(
            v.string(),
            v.description('Azure Blob Storage secret key.'),
          ),
          azure_blob_storage_account: v.pipe(
            v.string(),
            v.description('Azure Blob Storage Account name'),
            v.metadata({ examples: ['storage-account-name'] }),
          ),
          azure_blob_storage_container: v.pipe(
            v.string(),
            v.description('Azure Blob Storage Container name'),
            v.metadata({ examples: ['container-name'] }),
          ),
          azure_blob_storage_sas_token: v.pipe(
            v.string(),
            v.description('Shared Access Signature (SAS) token'),
            v.metadata({ examples: ['storage-sas-token'] }),
          ),
          azure_files_storage_access_key: v.pipe(
            v.string(),
            v.description('Azure File Storage access key.'),
          ),
          azure_files_storage_account: v.pipe(
            v.string(),
            v.description('Azure File Storage Account name'),
            v.metadata({ examples: ['storage-account-name'] }),
          ),
          azure_files_storage_sas_token: v.pipe(
            v.string(),
            v.description('Shared Access Signature (SAS) token'),
            v.metadata({ examples: ['storage-sas-token'] }),
          ),
          azure_files_storage_share_name: v.pipe(
            v.string(),
            v.description('Azure File Storage Share name'),
            v.metadata({ examples: ['share-name'] }),
          ),
          backblaze_b2_application_key: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage applicationKey.'),
          ),
          backblaze_b2_bucket: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          backblaze_b2_key_id: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage keyID.'),
          ),
          backblaze_b2_s3_endpoint: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage S3 Endpoint'),
            v.metadata({ examples: ['s3.us-west-001.backblazeb2.com'] }),
          ),
          enable_dedicated_ips: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('`true` if remote server only accepts connections from dedicated IPs'),
            v.metadata({ examples: [true] }),
          ),
          filebase_access_key: v.pipe(
            v.string(),
            v.description('Filebase Access Key.'),
            v.metadata({ examples: ['example'] }),
          ),
          filebase_bucket: v.pipe(
            v.string(),
            v.description('Filebase Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          filebase_secret_key: v.pipe(v.string(), v.description('Filebase secret key')),
          files_agent_permission_set: v.pipe(
            v.picklist(['read_write', 'read_only', 'write_only']),
            v.description(
              'Local permissions for files agent. read_only, write_only, or read_write',
            ),
            v.metadata({ examples: ['read_write'] }),
          ),
          files_agent_root: v.pipe(
            v.string(),
            v.description('Agent local root path'),
            v.metadata({ examples: ['example'] }),
          ),
          google_cloud_storage_bucket: v.pipe(
            v.string(),
            v.description('Google Cloud Storage bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          google_cloud_storage_credentials_json: v.pipe(
            v.string(),
            v.description(
              'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
            ),
          ),
          google_cloud_storage_project_id: v.pipe(
            v.string(),
            v.description('Google Cloud Project ID'),
            v.metadata({ examples: ['my-project'] }),
          ),
          hostname: v.pipe(
            v.string(),
            v.description('Hostname or IP address'),
            v.metadata({ examples: ['remote-server.com'] }),
          ),
          max_connections: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
            ),
            v.metadata({ examples: [1] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Internal name for your reference'),
            v.metadata({ examples: ['My Remote server'] }),
          ),
          one_drive_account_type: v.pipe(
            v.picklist(['personal', 'business_other']),
            v.description('Either personal or business_other account types'),
            v.metadata({ examples: ['personal'] }),
          ),
          password: v.pipe(v.string(), v.description('Password if needed.')),
          pin_to_site_region: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
            ),
            v.metadata({ examples: [true] }),
          ),
          port: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Port for remote server.  Not needed for S3.'),
            v.metadata({ examples: [1] }),
          ),
          private_key: v.pipe(v.string(), v.description('Private key if needed.')),
          private_key_passphrase: v.pipe(
            v.string(),
            v.description('Passphrase for private key if needed.'),
          ),
          rackspace_api_key: v.pipe(
            v.string(),
            v.description('Rackspace API key from the Rackspace Cloud Control Panel.'),
          ),
          rackspace_container: v.pipe(
            v.string(),
            v.description('The name of the container (top level directory) where files will sync.'),
            v.metadata({ examples: ['my-container'] }),
          ),
          rackspace_region: v.pipe(
            v.string(),
            v.description(
              'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
            ),
            v.metadata({ examples: ['dfw'] }),
          ),
          rackspace_username: v.pipe(
            v.string(),
            v.description('Rackspace username used to login to the Rackspace Cloud Control Panel.'),
            v.metadata({ examples: ['rackspaceuser'] }),
          ),
          reset_authentication: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Reset authenticated account'),
          ),
          s3_bucket: v.pipe(
            v.string(),
            v.description('S3 bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          s3_compatible_access_key: v.pipe(
            v.string(),
            v.description('S3-compatible Access Key.'),
            v.metadata({ examples: ['example'] }),
          ),
          s3_compatible_bucket: v.pipe(
            v.string(),
            v.description('S3-compatible Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          s3_compatible_endpoint: v.pipe(
            v.string(),
            v.description('S3-compatible endpoint'),
            v.metadata({ examples: ['mys3platform.com'] }),
          ),
          s3_compatible_region: v.pipe(
            v.string(),
            v.description('S3-compatible endpoint'),
            v.metadata({ examples: ['us-east-1'] }),
          ),
          s3_compatible_secret_key: v.pipe(v.string(), v.description('S3-compatible secret key')),
          s3_region: v.pipe(
            v.string(),
            v.description('S3 region'),
            v.metadata({ examples: ['us-east-1'] }),
          ),
          server_certificate: v.pipe(
            v.picklist(['require_match', 'allow_any']),
            v.description('Remote server certificate'),
            v.metadata({ examples: ['require_match'] }),
          ),
          server_host_key: v.pipe(
            v.string(),
            v.description(
              'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
            ),
            v.metadata({ examples: ['[public key]'] }),
          ),
          server_type: v.pipe(
            v.picklist([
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
            ]),
            v.description('Remote server type.'),
            v.metadata({ examples: ['s3'] }),
          ),
          ssl: v.pipe(
            v.picklist(['if_available', 'require', 'require_implicit', 'never']),
            v.description('Should we require SSL?'),
            v.metadata({ examples: ['if_available'] }),
          ),
          ssl_certificate: v.pipe(v.string(), v.description('SSL client certificate.')),
          username: v.pipe(
            v.string(),
            v.description('Remote server username.  Not needed for S3 buckets.'),
            v.metadata({ examples: ['user'] }),
          ),
          wasabi_access_key: v.pipe(
            v.string(),
            v.description('Wasabi access key.'),
            v.metadata({ examples: ['example'] }),
          ),
          wasabi_bucket: v.pipe(
            v.string(),
            v.description('Wasabi Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          wasabi_region: v.pipe(
            v.string(),
            v.description('Wasabi region'),
            v.metadata({ examples: ['us-west-1'] }),
          ),
          wasabi_secret_key: v.pipe(v.string(), v.description('Wasabi secret key.')),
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
          content: { 'application/json': { schema: resolver(RemoteServerEntitySchema) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(RemoteServerEntitySchema) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          aws_access_key: v.pipe(
            v.string(),
            v.description('AWS Access Key.'),
            v.metadata({ examples: ['example'] }),
          ),
          aws_secret_key: v.pipe(v.string(), v.description('AWS secret key.')),
          azure_blob_storage_access_key: v.pipe(
            v.string(),
            v.description('Azure Blob Storage secret key.'),
          ),
          azure_blob_storage_account: v.pipe(
            v.string(),
            v.description('Azure Blob Storage Account name'),
            v.metadata({ examples: ['storage-account-name'] }),
          ),
          azure_blob_storage_container: v.pipe(
            v.string(),
            v.description('Azure Blob Storage Container name'),
            v.metadata({ examples: ['container-name'] }),
          ),
          azure_blob_storage_sas_token: v.pipe(
            v.string(),
            v.description('Shared Access Signature (SAS) token'),
            v.metadata({ examples: ['storage-sas-token'] }),
          ),
          azure_files_storage_access_key: v.pipe(
            v.string(),
            v.description('Azure File Storage access key.'),
          ),
          azure_files_storage_account: v.pipe(
            v.string(),
            v.description('Azure File Storage Account name'),
            v.metadata({ examples: ['storage-account-name'] }),
          ),
          azure_files_storage_sas_token: v.pipe(
            v.string(),
            v.description('Shared Access Signature (SAS) token'),
            v.metadata({ examples: ['storage-sas-token'] }),
          ),
          azure_files_storage_share_name: v.pipe(
            v.string(),
            v.description('Azure File Storage Share name'),
            v.metadata({ examples: ['share-name'] }),
          ),
          backblaze_b2_application_key: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage applicationKey.'),
          ),
          backblaze_b2_bucket: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          backblaze_b2_key_id: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage keyID.'),
          ),
          backblaze_b2_s3_endpoint: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage S3 Endpoint'),
            v.metadata({ examples: ['s3.us-west-001.backblazeb2.com'] }),
          ),
          enable_dedicated_ips: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('`true` if remote server only accepts connections from dedicated IPs'),
            v.metadata({ examples: [true] }),
          ),
          filebase_access_key: v.pipe(
            v.string(),
            v.description('Filebase Access Key.'),
            v.metadata({ examples: ['example'] }),
          ),
          filebase_bucket: v.pipe(
            v.string(),
            v.description('Filebase Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          filebase_secret_key: v.pipe(v.string(), v.description('Filebase secret key')),
          files_agent_permission_set: v.pipe(
            v.picklist(['read_write', 'read_only', 'write_only']),
            v.description(
              'Local permissions for files agent. read_only, write_only, or read_write',
            ),
            v.metadata({ examples: ['read_write'] }),
          ),
          files_agent_root: v.pipe(
            v.string(),
            v.description('Agent local root path'),
            v.metadata({ examples: ['example'] }),
          ),
          google_cloud_storage_bucket: v.pipe(
            v.string(),
            v.description('Google Cloud Storage bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          google_cloud_storage_credentials_json: v.pipe(
            v.string(),
            v.description(
              'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
            ),
          ),
          google_cloud_storage_project_id: v.pipe(
            v.string(),
            v.description('Google Cloud Project ID'),
            v.metadata({ examples: ['my-project'] }),
          ),
          hostname: v.pipe(
            v.string(),
            v.description('Hostname or IP address'),
            v.metadata({ examples: ['remote-server.com'] }),
          ),
          max_connections: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
            ),
            v.metadata({ examples: [1] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Internal name for your reference'),
            v.metadata({ examples: ['My Remote server'] }),
          ),
          one_drive_account_type: v.pipe(
            v.picklist(['personal', 'business_other']),
            v.description('Either personal or business_other account types'),
            v.metadata({ examples: ['personal'] }),
          ),
          password: v.pipe(v.string(), v.description('Password if needed.')),
          pin_to_site_region: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
            ),
            v.metadata({ examples: [true] }),
          ),
          port: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Port for remote server.  Not needed for S3.'),
            v.metadata({ examples: [1] }),
          ),
          private_key: v.pipe(v.string(), v.description('Private key if needed.')),
          private_key_passphrase: v.pipe(
            v.string(),
            v.description('Passphrase for private key if needed.'),
          ),
          rackspace_api_key: v.pipe(
            v.string(),
            v.description('Rackspace API key from the Rackspace Cloud Control Panel.'),
          ),
          rackspace_container: v.pipe(
            v.string(),
            v.description('The name of the container (top level directory) where files will sync.'),
            v.metadata({ examples: ['my-container'] }),
          ),
          rackspace_region: v.pipe(
            v.string(),
            v.description(
              'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
            ),
            v.metadata({ examples: ['dfw'] }),
          ),
          rackspace_username: v.pipe(
            v.string(),
            v.description('Rackspace username used to login to the Rackspace Cloud Control Panel.'),
            v.metadata({ examples: ['rackspaceuser'] }),
          ),
          reset_authentication: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Reset authenticated account'),
          ),
          s3_bucket: v.pipe(
            v.string(),
            v.description('S3 bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          s3_compatible_access_key: v.pipe(
            v.string(),
            v.description('S3-compatible Access Key.'),
            v.metadata({ examples: ['example'] }),
          ),
          s3_compatible_bucket: v.pipe(
            v.string(),
            v.description('S3-compatible Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          s3_compatible_endpoint: v.pipe(
            v.string(),
            v.description('S3-compatible endpoint'),
            v.metadata({ examples: ['mys3platform.com'] }),
          ),
          s3_compatible_region: v.pipe(
            v.string(),
            v.description('S3-compatible endpoint'),
            v.metadata({ examples: ['us-east-1'] }),
          ),
          s3_compatible_secret_key: v.pipe(v.string(), v.description('S3-compatible secret key')),
          s3_region: v.pipe(
            v.string(),
            v.description('S3 region'),
            v.metadata({ examples: ['us-east-1'] }),
          ),
          server_certificate: v.pipe(
            v.picklist(['require_match', 'allow_any']),
            v.description('Remote server certificate'),
            v.metadata({ examples: ['require_match'] }),
          ),
          server_host_key: v.pipe(
            v.string(),
            v.description(
              'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
            ),
            v.metadata({ examples: ['[public key]'] }),
          ),
          server_type: v.pipe(
            v.picklist([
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
            ]),
            v.description('Remote server type.'),
            v.metadata({ examples: ['s3'] }),
          ),
          ssl: v.pipe(
            v.picklist(['if_available', 'require', 'require_implicit', 'never']),
            v.description('Should we require SSL?'),
            v.metadata({ examples: ['if_available'] }),
          ),
          ssl_certificate: v.pipe(v.string(), v.description('SSL client certificate.')),
          username: v.pipe(
            v.string(),
            v.description('Remote server username.  Not needed for S3 buckets.'),
            v.metadata({ examples: ['user'] }),
          ),
          wasabi_access_key: v.pipe(
            v.string(),
            v.description('Wasabi access key.'),
            v.metadata({ examples: ['example'] }),
          ),
          wasabi_bucket: v.pipe(
            v.string(),
            v.description('Wasabi Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          wasabi_region: v.pipe(
            v.string(),
            v.description('Wasabi region'),
            v.metadata({ examples: ['us-west-1'] }),
          ),
          wasabi_secret_key: v.pipe(v.string(), v.description('Wasabi secret key.')),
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
            'application/json': { schema: resolver(RemoteServerConfigurationFileEntitySchema) },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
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
            'application/json': { schema: resolver(RemoteServerConfigurationFileEntitySchema) },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          api_token: v.pipe(
            v.string(),
            v.description('Files Agent API Token'),
            v.metadata({ examples: ['example'] }),
          ),
          config_version: v.pipe(
            v.string(),
            v.description('agent config version'),
            v.metadata({ examples: ['example'] }),
          ),
          hostname: v.pipe(v.string(), v.metadata({ examples: ['example'] })),
          permission_set: v.pipe(v.string(), v.metadata({ examples: ['full'] })),
          port: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Incoming port for files agent connections'),
            v.metadata({ examples: [1] }),
          ),
          private_key: v.pipe(
            v.string(),
            v.description('private key'),
            v.metadata({ examples: ['example'] }),
          ),
          public_key: v.pipe(
            v.string(),
            v.description('public key'),
            v.metadata({ examples: ['example'] }),
          ),
          root: v.pipe(
            v.string(),
            v.description('Agent local root path'),
            v.metadata({ examples: ['example'] }),
          ),
          server_host_key: v.pipe(v.string(), v.metadata({ examples: ['example'] })),
          status: v.pipe(
            v.string(),
            v.description('either running or shutdown'),
            v.metadata({ examples: ['example'] }),
          ),
          subdomain: v.pipe(v.string(), v.metadata({ examples: ['example'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

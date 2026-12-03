import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type(RemoteServerEntitySchema).array()) },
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
      type({
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
      type({
        'aws_access_key?': type('string').describe('AWS Access Key.'),
        'aws_secret_key?': type('string').describe('AWS secret key.'),
        'azure_blob_storage_access_key?': type('string').describe('Azure Blob Storage secret key.'),
        'azure_blob_storage_account?': type('string').describe('Azure Blob Storage Account name'),
        'azure_blob_storage_container?': type('string').describe(
          'Azure Blob Storage Container name',
        ),
        'azure_blob_storage_sas_token?': type('string').describe(
          'Shared Access Signature (SAS) token',
        ),
        'azure_files_storage_access_key?': type('string').describe(
          'Azure File Storage access key.',
        ),
        'azure_files_storage_account?': type('string').describe('Azure File Storage Account name'),
        'azure_files_storage_sas_token?': type('string').describe(
          'Shared Access Signature (SAS) token',
        ),
        'azure_files_storage_share_name?': type('string').describe('Azure File Storage Share name'),
        'backblaze_b2_application_key?': type('string').describe(
          'Backblaze B2 Cloud Storage applicationKey.',
        ),
        'backblaze_b2_bucket?': type('string').describe('Backblaze B2 Cloud Storage Bucket name'),
        'backblaze_b2_key_id?': type('string').describe('Backblaze B2 Cloud Storage keyID.'),
        'backblaze_b2_s3_endpoint?': type('string').describe(
          'Backblaze B2 Cloud Storage S3 Endpoint',
        ),
        'enable_dedicated_ips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('`true` if remote server only accepts connections from dedicated IPs'),
        'filebase_access_key?': type('string').describe('Filebase Access Key.'),
        'filebase_bucket?': type('string').describe('Filebase Bucket name'),
        'filebase_secret_key?': type('string').describe('Filebase secret key'),
        'files_agent_permission_set?': type("'read_write' | 'read_only' | 'write_only'").describe(
          'Local permissions for files agent. read_only, write_only, or read_write',
        ),
        'files_agent_root?': type('string').describe('Agent local root path'),
        'google_cloud_storage_bucket?': type('string').describe('Google Cloud Storage bucket name'),
        'google_cloud_storage_credentials_json?': type('string').describe(
          'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
        ),
        'google_cloud_storage_project_id?': type('string').describe('Google Cloud Project ID'),
        'hostname?': type('string').describe('Hostname or IP address'),
        'max_connections?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
          ),
        'name?': type('string').describe('Internal name for your reference'),
        'one_drive_account_type?': type("'personal' | 'business_other'").describe(
          'Either personal or business_other account types',
        ),
        'password?': type('string').describe('Password if needed.'),
        'pin_to_site_region?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
          ),
        'port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Port for remote server.  Not needed for S3.'),
        'private_key?': type('string').describe('Private key if needed.'),
        'private_key_passphrase?': type('string').describe('Passphrase for private key if needed.'),
        'rackspace_api_key?': type('string').describe(
          'Rackspace API key from the Rackspace Cloud Control Panel.',
        ),
        'rackspace_container?': type('string').describe(
          'The name of the container (top level directory) where files will sync.',
        ),
        'rackspace_region?': type('string').describe(
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        ),
        'rackspace_username?': type('string').describe(
          'Rackspace username used to login to the Rackspace Cloud Control Panel.',
        ),
        'reset_authentication?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Reset authenticated account'),
        's3_bucket?': type('string').describe('S3 bucket name'),
        's3_compatible_access_key?': type('string').describe('S3-compatible Access Key.'),
        's3_compatible_bucket?': type('string').describe('S3-compatible Bucket name'),
        's3_compatible_endpoint?': type('string').describe('S3-compatible endpoint'),
        's3_compatible_region?': type('string').describe('S3-compatible endpoint'),
        's3_compatible_secret_key?': type('string').describe('S3-compatible secret key'),
        's3_region?': type('string').describe('S3 region'),
        'server_certificate?': type("'require_match' | 'allow_any'").describe(
          'Remote server certificate',
        ),
        'server_host_key?': type('string').describe(
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        ),
        'server_type?': type
          .enumerated(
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
          )
          .describe('Remote server type.'),
        'ssl?': type("'if_available' | 'require' | 'require_implicit' | 'never'").describe(
          'Should we require SSL?',
        ),
        'ssl_certificate?': type('string').describe('SSL client certificate.'),
        'username?': type('string').describe('Remote server username.  Not needed for S3 buckets.'),
        'wasabi_access_key?': type('string').describe('Wasabi access key.'),
        'wasabi_bucket?': type('string').describe('Wasabi Bucket name'),
        'wasabi_region?': type('string').describe('Wasabi region'),
        'wasabi_secret_key?': type('string').describe('Wasabi secret key.'),
      }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'form',
      type({
        'aws_access_key?': type('string').describe('AWS Access Key.'),
        'aws_secret_key?': type('string').describe('AWS secret key.'),
        'azure_blob_storage_access_key?': type('string').describe('Azure Blob Storage secret key.'),
        'azure_blob_storage_account?': type('string').describe('Azure Blob Storage Account name'),
        'azure_blob_storage_container?': type('string').describe(
          'Azure Blob Storage Container name',
        ),
        'azure_blob_storage_sas_token?': type('string').describe(
          'Shared Access Signature (SAS) token',
        ),
        'azure_files_storage_access_key?': type('string').describe(
          'Azure File Storage access key.',
        ),
        'azure_files_storage_account?': type('string').describe('Azure File Storage Account name'),
        'azure_files_storage_sas_token?': type('string').describe(
          'Shared Access Signature (SAS) token',
        ),
        'azure_files_storage_share_name?': type('string').describe('Azure File Storage Share name'),
        'backblaze_b2_application_key?': type('string').describe(
          'Backblaze B2 Cloud Storage applicationKey.',
        ),
        'backblaze_b2_bucket?': type('string').describe('Backblaze B2 Cloud Storage Bucket name'),
        'backblaze_b2_key_id?': type('string').describe('Backblaze B2 Cloud Storage keyID.'),
        'backblaze_b2_s3_endpoint?': type('string').describe(
          'Backblaze B2 Cloud Storage S3 Endpoint',
        ),
        'enable_dedicated_ips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('`true` if remote server only accepts connections from dedicated IPs'),
        'filebase_access_key?': type('string').describe('Filebase Access Key.'),
        'filebase_bucket?': type('string').describe('Filebase Bucket name'),
        'filebase_secret_key?': type('string').describe('Filebase secret key'),
        'files_agent_permission_set?': type("'read_write' | 'read_only' | 'write_only'").describe(
          'Local permissions for files agent. read_only, write_only, or read_write',
        ),
        'files_agent_root?': type('string').describe('Agent local root path'),
        'google_cloud_storage_bucket?': type('string').describe('Google Cloud Storage bucket name'),
        'google_cloud_storage_credentials_json?': type('string').describe(
          'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
        ),
        'google_cloud_storage_project_id?': type('string').describe('Google Cloud Project ID'),
        'hostname?': type('string').describe('Hostname or IP address'),
        'max_connections?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
          ),
        'name?': type('string').describe('Internal name for your reference'),
        'one_drive_account_type?': type("'personal' | 'business_other'").describe(
          'Either personal or business_other account types',
        ),
        'password?': type('string').describe('Password if needed.'),
        'pin_to_site_region?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
          ),
        'port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Port for remote server.  Not needed for S3.'),
        'private_key?': type('string').describe('Private key if needed.'),
        'private_key_passphrase?': type('string').describe('Passphrase for private key if needed.'),
        'rackspace_api_key?': type('string').describe(
          'Rackspace API key from the Rackspace Cloud Control Panel.',
        ),
        'rackspace_container?': type('string').describe(
          'The name of the container (top level directory) where files will sync.',
        ),
        'rackspace_region?': type('string').describe(
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        ),
        'rackspace_username?': type('string').describe(
          'Rackspace username used to login to the Rackspace Cloud Control Panel.',
        ),
        'reset_authentication?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Reset authenticated account'),
        's3_bucket?': type('string').describe('S3 bucket name'),
        's3_compatible_access_key?': type('string').describe('S3-compatible Access Key.'),
        's3_compatible_bucket?': type('string').describe('S3-compatible Bucket name'),
        's3_compatible_endpoint?': type('string').describe('S3-compatible endpoint'),
        's3_compatible_region?': type('string').describe('S3-compatible endpoint'),
        's3_compatible_secret_key?': type('string').describe('S3-compatible secret key'),
        's3_region?': type('string').describe('S3 region'),
        'server_certificate?': type("'require_match' | 'allow_any'").describe(
          'Remote server certificate',
        ),
        'server_host_key?': type('string').describe(
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        ),
        'server_type?': type
          .enumerated(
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
          )
          .describe('Remote server type.'),
        'ssl?': type("'if_available' | 'require' | 'require_implicit' | 'never'").describe(
          'Should we require SSL?',
        ),
        'ssl_certificate?': type('string').describe('SSL client certificate.'),
        'username?': type('string').describe('Remote server username.  Not needed for S3 buckets.'),
        'wasabi_access_key?': type('string').describe('Wasabi access key.'),
        'wasabi_bucket?': type('string').describe('Wasabi Bucket name'),
        'wasabi_region?': type('string').describe('Wasabi region'),
        'wasabi_secret_key?': type('string').describe('Wasabi secret key.'),
      }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'form',
      type({
        'api_token?': type('string').describe('Files Agent API Token'),
        'config_version?': type('string').describe('agent config version'),
        'hostname?': 'string',
        'permission_set?': 'string',
        'port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Incoming port for files agent connections'),
        'private_key?': type('string').describe('private key'),
        'public_key?': type('string').describe('public key'),
        'root?': type('string').describe('Agent local root path'),
        'server_host_key?': 'string',
        'status?': type('string').describe('either running or shutdown'),
        'subdomain?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

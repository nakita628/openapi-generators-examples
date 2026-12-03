import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const remoteServersHandler = new Hono()
  .get(
    '/remote_servers',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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

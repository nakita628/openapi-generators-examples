import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RemoteServerConfigurationFileEntitySchema, RemoteServerEntitySchema } from '../components'

export const remoteServersHandler = new Hono()
  .get(
    '/remote_servers',
    describeRoute({
      description: 'List Remote Servers',
      operationId: 'GetRemoteServers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(RemoteServerEntitySchema)) } },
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
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        aws_access_key: z
          .string()
          .meta({ description: 'AWS Access Key.', examples: ['example'] })
          .exactOptional(),
        aws_secret_key: z.string().meta({ description: 'AWS secret key.' }).exactOptional(),
        azure_blob_storage_access_key: z
          .string()
          .meta({ description: 'Azure Blob Storage secret key.' })
          .exactOptional(),
        azure_blob_storage_account: z
          .string()
          .meta({
            description: 'Azure Blob Storage Account name',
            examples: ['storage-account-name'],
          })
          .exactOptional(),
        azure_blob_storage_container: z
          .string()
          .meta({ description: 'Azure Blob Storage Container name', examples: ['container-name'] })
          .exactOptional(),
        azure_blob_storage_sas_token: z
          .string()
          .meta({
            description: 'Shared Access Signature (SAS) token',
            examples: ['storage-sas-token'],
          })
          .exactOptional(),
        azure_files_storage_access_key: z
          .string()
          .meta({ description: 'Azure File Storage access key.' })
          .exactOptional(),
        azure_files_storage_account: z
          .string()
          .meta({
            description: 'Azure File Storage Account name',
            examples: ['storage-account-name'],
          })
          .exactOptional(),
        azure_files_storage_sas_token: z
          .string()
          .meta({
            description: 'Shared Access Signature (SAS) token',
            examples: ['storage-sas-token'],
          })
          .exactOptional(),
        azure_files_storage_share_name: z
          .string()
          .meta({ description: 'Azure File Storage Share name', examples: ['share-name'] })
          .exactOptional(),
        backblaze_b2_application_key: z
          .string()
          .meta({ description: 'Backblaze B2 Cloud Storage applicationKey.' })
          .exactOptional(),
        backblaze_b2_bucket: z
          .string()
          .meta({ description: 'Backblaze B2 Cloud Storage Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        backblaze_b2_key_id: z
          .string()
          .meta({ description: 'Backblaze B2 Cloud Storage keyID.' })
          .exactOptional(),
        backblaze_b2_s3_endpoint: z
          .string()
          .meta({
            description: 'Backblaze B2 Cloud Storage S3 Endpoint',
            examples: ['s3.us-west-001.backblazeb2.com'],
          })
          .exactOptional(),
        enable_dedicated_ips: z
          .stringbool()
          .meta({
            description: '`true` if remote server only accepts connections from dedicated IPs',
            examples: [true],
          })
          .exactOptional(),
        filebase_access_key: z
          .string()
          .meta({ description: 'Filebase Access Key.', examples: ['example'] })
          .exactOptional(),
        filebase_bucket: z
          .string()
          .meta({ description: 'Filebase Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        filebase_secret_key: z
          .string()
          .meta({ description: 'Filebase secret key' })
          .exactOptional(),
        files_agent_permission_set: z
          .enum(['read_write', 'read_only', 'write_only'])
          .meta({
            description: 'Local permissions for files agent. read_only, write_only, or read_write',
            examples: ['read_write'],
          })
          .exactOptional(),
        files_agent_root: z
          .string()
          .meta({ description: 'Agent local root path', examples: ['example'] })
          .exactOptional(),
        google_cloud_storage_bucket: z
          .string()
          .meta({ description: 'Google Cloud Storage bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        google_cloud_storage_credentials_json: z
          .string()
          .meta({
            description:
              'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
          })
          .exactOptional(),
        google_cloud_storage_project_id: z
          .string()
          .meta({ description: 'Google Cloud Project ID', examples: ['my-project'] })
          .exactOptional(),
        hostname: z
          .string()
          .meta({ description: 'Hostname or IP address', examples: ['remote-server.com'] })
          .exactOptional(),
        max_connections: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
            examples: [1],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Internal name for your reference', examples: ['My Remote server'] })
          .exactOptional(),
        one_drive_account_type: z
          .enum(['personal', 'business_other'])
          .meta({
            description: 'Either personal or business_other account types',
            examples: ['personal'],
          })
          .exactOptional(),
        password: z.string().meta({ description: 'Password if needed.' }).exactOptional(),
        pin_to_site_region: z
          .stringbool()
          .meta({
            description:
              'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
            examples: [true],
          })
          .exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Port for remote server.  Not needed for S3.', examples: [1] })
          .exactOptional(),
        private_key: z.string().meta({ description: 'Private key if needed.' }).exactOptional(),
        private_key_passphrase: z
          .string()
          .meta({ description: 'Passphrase for private key if needed.' })
          .exactOptional(),
        rackspace_api_key: z
          .string()
          .meta({ description: 'Rackspace API key from the Rackspace Cloud Control Panel.' })
          .exactOptional(),
        rackspace_container: z
          .string()
          .meta({
            description: 'The name of the container (top level directory) where files will sync.',
            examples: ['my-container'],
          })
          .exactOptional(),
        rackspace_region: z
          .string()
          .meta({
            description:
              'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
            examples: ['dfw'],
          })
          .exactOptional(),
        rackspace_username: z
          .string()
          .meta({
            description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
            examples: ['rackspaceuser'],
          })
          .exactOptional(),
        reset_authentication: z
          .stringbool()
          .meta({ description: 'Reset authenticated account' })
          .exactOptional(),
        s3_bucket: z
          .string()
          .meta({ description: 'S3 bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        s3_compatible_access_key: z
          .string()
          .meta({ description: 'S3-compatible Access Key.', examples: ['example'] })
          .exactOptional(),
        s3_compatible_bucket: z
          .string()
          .meta({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        s3_compatible_endpoint: z
          .string()
          .meta({ description: 'S3-compatible endpoint', examples: ['mys3platform.com'] })
          .exactOptional(),
        s3_compatible_region: z
          .string()
          .meta({ description: 'S3-compatible endpoint', examples: ['us-east-1'] })
          .exactOptional(),
        s3_compatible_secret_key: z
          .string()
          .meta({ description: 'S3-compatible secret key' })
          .exactOptional(),
        s3_region: z
          .string()
          .meta({ description: 'S3 region', examples: ['us-east-1'] })
          .exactOptional(),
        server_certificate: z
          .enum(['require_match', 'allow_any'])
          .meta({ description: 'Remote server certificate', examples: ['require_match'] })
          .exactOptional(),
        server_host_key: z
          .string()
          .meta({
            description:
              'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
            examples: ['[public key]'],
          })
          .exactOptional(),
        server_type: z
          .enum([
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
          ])
          .meta({ description: 'Remote server type.', examples: ['s3'] })
          .exactOptional(),
        ssl: z
          .enum(['if_available', 'require', 'require_implicit', 'never'])
          .meta({ description: 'Should we require SSL?', examples: ['if_available'] })
          .exactOptional(),
        ssl_certificate: z
          .string()
          .meta({ description: 'SSL client certificate.' })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description: 'Remote server username.  Not needed for S3 buckets.',
            examples: ['user'],
          })
          .exactOptional(),
        wasabi_access_key: z
          .string()
          .meta({ description: 'Wasabi access key.', examples: ['example'] })
          .exactOptional(),
        wasabi_bucket: z
          .string()
          .meta({ description: 'Wasabi Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        wasabi_region: z
          .string()
          .meta({ description: 'Wasabi region', examples: ['us-west-1'] })
          .exactOptional(),
        wasabi_secret_key: z.string().meta({ description: 'Wasabi secret key.' }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        aws_access_key: z
          .string()
          .meta({ description: 'AWS Access Key.', examples: ['example'] })
          .exactOptional(),
        aws_secret_key: z.string().meta({ description: 'AWS secret key.' }).exactOptional(),
        azure_blob_storage_access_key: z
          .string()
          .meta({ description: 'Azure Blob Storage secret key.' })
          .exactOptional(),
        azure_blob_storage_account: z
          .string()
          .meta({
            description: 'Azure Blob Storage Account name',
            examples: ['storage-account-name'],
          })
          .exactOptional(),
        azure_blob_storage_container: z
          .string()
          .meta({ description: 'Azure Blob Storage Container name', examples: ['container-name'] })
          .exactOptional(),
        azure_blob_storage_sas_token: z
          .string()
          .meta({
            description: 'Shared Access Signature (SAS) token',
            examples: ['storage-sas-token'],
          })
          .exactOptional(),
        azure_files_storage_access_key: z
          .string()
          .meta({ description: 'Azure File Storage access key.' })
          .exactOptional(),
        azure_files_storage_account: z
          .string()
          .meta({
            description: 'Azure File Storage Account name',
            examples: ['storage-account-name'],
          })
          .exactOptional(),
        azure_files_storage_sas_token: z
          .string()
          .meta({
            description: 'Shared Access Signature (SAS) token',
            examples: ['storage-sas-token'],
          })
          .exactOptional(),
        azure_files_storage_share_name: z
          .string()
          .meta({ description: 'Azure File Storage Share name', examples: ['share-name'] })
          .exactOptional(),
        backblaze_b2_application_key: z
          .string()
          .meta({ description: 'Backblaze B2 Cloud Storage applicationKey.' })
          .exactOptional(),
        backblaze_b2_bucket: z
          .string()
          .meta({ description: 'Backblaze B2 Cloud Storage Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        backblaze_b2_key_id: z
          .string()
          .meta({ description: 'Backblaze B2 Cloud Storage keyID.' })
          .exactOptional(),
        backblaze_b2_s3_endpoint: z
          .string()
          .meta({
            description: 'Backblaze B2 Cloud Storage S3 Endpoint',
            examples: ['s3.us-west-001.backblazeb2.com'],
          })
          .exactOptional(),
        enable_dedicated_ips: z
          .stringbool()
          .meta({
            description: '`true` if remote server only accepts connections from dedicated IPs',
            examples: [true],
          })
          .exactOptional(),
        filebase_access_key: z
          .string()
          .meta({ description: 'Filebase Access Key.', examples: ['example'] })
          .exactOptional(),
        filebase_bucket: z
          .string()
          .meta({ description: 'Filebase Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        filebase_secret_key: z
          .string()
          .meta({ description: 'Filebase secret key' })
          .exactOptional(),
        files_agent_permission_set: z
          .enum(['read_write', 'read_only', 'write_only'])
          .meta({
            description: 'Local permissions for files agent. read_only, write_only, or read_write',
            examples: ['read_write'],
          })
          .exactOptional(),
        files_agent_root: z
          .string()
          .meta({ description: 'Agent local root path', examples: ['example'] })
          .exactOptional(),
        google_cloud_storage_bucket: z
          .string()
          .meta({ description: 'Google Cloud Storage bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        google_cloud_storage_credentials_json: z
          .string()
          .meta({
            description:
              'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
          })
          .exactOptional(),
        google_cloud_storage_project_id: z
          .string()
          .meta({ description: 'Google Cloud Project ID', examples: ['my-project'] })
          .exactOptional(),
        hostname: z
          .string()
          .meta({ description: 'Hostname or IP address', examples: ['remote-server.com'] })
          .exactOptional(),
        max_connections: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
            examples: [1],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Internal name for your reference', examples: ['My Remote server'] })
          .exactOptional(),
        one_drive_account_type: z
          .enum(['personal', 'business_other'])
          .meta({
            description: 'Either personal or business_other account types',
            examples: ['personal'],
          })
          .exactOptional(),
        password: z.string().meta({ description: 'Password if needed.' }).exactOptional(),
        pin_to_site_region: z
          .stringbool()
          .meta({
            description:
              'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
            examples: [true],
          })
          .exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Port for remote server.  Not needed for S3.', examples: [1] })
          .exactOptional(),
        private_key: z.string().meta({ description: 'Private key if needed.' }).exactOptional(),
        private_key_passphrase: z
          .string()
          .meta({ description: 'Passphrase for private key if needed.' })
          .exactOptional(),
        rackspace_api_key: z
          .string()
          .meta({ description: 'Rackspace API key from the Rackspace Cloud Control Panel.' })
          .exactOptional(),
        rackspace_container: z
          .string()
          .meta({
            description: 'The name of the container (top level directory) where files will sync.',
            examples: ['my-container'],
          })
          .exactOptional(),
        rackspace_region: z
          .string()
          .meta({
            description:
              'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
            examples: ['dfw'],
          })
          .exactOptional(),
        rackspace_username: z
          .string()
          .meta({
            description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
            examples: ['rackspaceuser'],
          })
          .exactOptional(),
        reset_authentication: z
          .stringbool()
          .meta({ description: 'Reset authenticated account' })
          .exactOptional(),
        s3_bucket: z
          .string()
          .meta({ description: 'S3 bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        s3_compatible_access_key: z
          .string()
          .meta({ description: 'S3-compatible Access Key.', examples: ['example'] })
          .exactOptional(),
        s3_compatible_bucket: z
          .string()
          .meta({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        s3_compatible_endpoint: z
          .string()
          .meta({ description: 'S3-compatible endpoint', examples: ['mys3platform.com'] })
          .exactOptional(),
        s3_compatible_region: z
          .string()
          .meta({ description: 'S3-compatible endpoint', examples: ['us-east-1'] })
          .exactOptional(),
        s3_compatible_secret_key: z
          .string()
          .meta({ description: 'S3-compatible secret key' })
          .exactOptional(),
        s3_region: z
          .string()
          .meta({ description: 'S3 region', examples: ['us-east-1'] })
          .exactOptional(),
        server_certificate: z
          .enum(['require_match', 'allow_any'])
          .meta({ description: 'Remote server certificate', examples: ['require_match'] })
          .exactOptional(),
        server_host_key: z
          .string()
          .meta({
            description:
              'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
            examples: ['[public key]'],
          })
          .exactOptional(),
        server_type: z
          .enum([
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
          ])
          .meta({ description: 'Remote server type.', examples: ['s3'] })
          .exactOptional(),
        ssl: z
          .enum(['if_available', 'require', 'require_implicit', 'never'])
          .meta({ description: 'Should we require SSL?', examples: ['if_available'] })
          .exactOptional(),
        ssl_certificate: z
          .string()
          .meta({ description: 'SSL client certificate.' })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description: 'Remote server username.  Not needed for S3 buckets.',
            examples: ['user'],
          })
          .exactOptional(),
        wasabi_access_key: z
          .string()
          .meta({ description: 'Wasabi access key.', examples: ['example'] })
          .exactOptional(),
        wasabi_bucket: z
          .string()
          .meta({ description: 'Wasabi Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        wasabi_region: z
          .string()
          .meta({ description: 'Wasabi region', examples: ['us-west-1'] })
          .exactOptional(),
        wasabi_secret_key: z.string().meta({ description: 'Wasabi secret key.' }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        api_token: z
          .string()
          .meta({ description: 'Files Agent API Token', examples: ['example'] })
          .exactOptional(),
        config_version: z
          .string()
          .meta({ description: 'agent config version', examples: ['example'] })
          .exactOptional(),
        hostname: z
          .string()
          .meta({ examples: ['example'] })
          .exactOptional(),
        permission_set: z
          .string()
          .meta({ examples: ['full'] })
          .exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Incoming port for files agent connections', examples: [1] })
          .exactOptional(),
        private_key: z
          .string()
          .meta({ description: 'private key', examples: ['example'] })
          .exactOptional(),
        public_key: z
          .string()
          .meta({ description: 'public key', examples: ['example'] })
          .exactOptional(),
        root: z
          .string()
          .meta({ description: 'Agent local root path', examples: ['example'] })
          .exactOptional(),
        server_host_key: z
          .string()
          .meta({ examples: ['example'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'either running or shutdown', examples: ['example'] })
          .exactOptional(),
        subdomain: z
          .string()
          .meta({ examples: ['example'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

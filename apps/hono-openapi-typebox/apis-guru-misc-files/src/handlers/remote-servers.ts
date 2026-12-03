import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RemoteServerConfigurationFileEntitySchema, RemoteServerEntitySchema } from '../components'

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
              schema: resolver(toStandardSchemaV1(Type.Array(RemoteServerEntitySchema))),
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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RemoteServerEntitySchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          aws_access_key: Type.Optional(
            Type.String({ description: 'AWS Access Key.', examples: ['example'] }),
          ),
          aws_secret_key: Type.Optional(Type.String({ description: 'AWS secret key.' })),
          azure_blob_storage_access_key: Type.Optional(
            Type.String({ description: 'Azure Blob Storage secret key.' }),
          ),
          azure_blob_storage_account: Type.Optional(
            Type.String({
              description: 'Azure Blob Storage Account name',
              examples: ['storage-account-name'],
            }),
          ),
          azure_blob_storage_container: Type.Optional(
            Type.String({
              description: 'Azure Blob Storage Container name',
              examples: ['container-name'],
            }),
          ),
          azure_blob_storage_sas_token: Type.Optional(
            Type.String({
              description: 'Shared Access Signature (SAS) token',
              examples: ['storage-sas-token'],
            }),
          ),
          azure_files_storage_access_key: Type.Optional(
            Type.String({ description: 'Azure File Storage access key.' }),
          ),
          azure_files_storage_account: Type.Optional(
            Type.String({
              description: 'Azure File Storage Account name',
              examples: ['storage-account-name'],
            }),
          ),
          azure_files_storage_sas_token: Type.Optional(
            Type.String({
              description: 'Shared Access Signature (SAS) token',
              examples: ['storage-sas-token'],
            }),
          ),
          azure_files_storage_share_name: Type.Optional(
            Type.String({ description: 'Azure File Storage Share name', examples: ['share-name'] }),
          ),
          backblaze_b2_application_key: Type.Optional(
            Type.String({ description: 'Backblaze B2 Cloud Storage applicationKey.' }),
          ),
          backblaze_b2_bucket: Type.Optional(
            Type.String({
              description: 'Backblaze B2 Cloud Storage Bucket name',
              examples: ['my-bucket'],
            }),
          ),
          backblaze_b2_key_id: Type.Optional(
            Type.String({ description: 'Backblaze B2 Cloud Storage keyID.' }),
          ),
          backblaze_b2_s3_endpoint: Type.Optional(
            Type.String({
              description: 'Backblaze B2 Cloud Storage S3 Endpoint',
              examples: ['s3.us-west-001.backblazeb2.com'],
            }),
          ),
          enable_dedicated_ips: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filebase_access_key: Type.Optional(
            Type.String({ description: 'Filebase Access Key.', examples: ['example'] }),
          ),
          filebase_bucket: Type.Optional(
            Type.String({ description: 'Filebase Bucket name', examples: ['my-bucket'] }),
          ),
          filebase_secret_key: Type.Optional(Type.String({ description: 'Filebase secret key' })),
          files_agent_permission_set: Type.Optional(
            Type.Union(
              [Type.Literal('read_write'), Type.Literal('read_only'), Type.Literal('write_only')],
              {
                description:
                  'Local permissions for files agent. read_only, write_only, or read_write',
                examples: ['read_write'],
              },
            ),
          ),
          files_agent_root: Type.Optional(
            Type.String({ description: 'Agent local root path', examples: ['example'] }),
          ),
          google_cloud_storage_bucket: Type.Optional(
            Type.String({
              description: 'Google Cloud Storage bucket name',
              examples: ['my-bucket'],
            }),
          ),
          google_cloud_storage_credentials_json: Type.Optional(
            Type.String({
              description:
                'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
            }),
          ),
          google_cloud_storage_project_id: Type.Optional(
            Type.String({ description: 'Google Cloud Project ID', examples: ['my-project'] }),
          ),
          hostname: Type.Optional(
            Type.String({ description: 'Hostname or IP address', examples: ['remote-server.com'] }),
          ),
          max_connections: Type.Optional(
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
          name: Type.Optional(
            Type.String({
              description: 'Internal name for your reference',
              examples: ['My Remote server'],
            }),
          ),
          one_drive_account_type: Type.Optional(
            Type.Union([Type.Literal('personal'), Type.Literal('business_other')], {
              description: 'Either personal or business_other account types',
              examples: ['personal'],
            }),
          ),
          password: Type.Optional(Type.String({ description: 'Password if needed.' })),
          pin_to_site_region: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          port: Type.Optional(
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
          private_key: Type.Optional(Type.String({ description: 'Private key if needed.' })),
          private_key_passphrase: Type.Optional(
            Type.String({ description: 'Passphrase for private key if needed.' }),
          ),
          rackspace_api_key: Type.Optional(
            Type.String({
              description: 'Rackspace API key from the Rackspace Cloud Control Panel.',
            }),
          ),
          rackspace_container: Type.Optional(
            Type.String({
              description: 'The name of the container (top level directory) where files will sync.',
              examples: ['my-container'],
            }),
          ),
          rackspace_region: Type.Optional(
            Type.String({
              description:
                'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
              examples: ['dfw'],
            }),
          ),
          rackspace_username: Type.Optional(
            Type.String({
              description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
              examples: ['rackspaceuser'],
            }),
          ),
          reset_authentication: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          s3_bucket: Type.Optional(
            Type.String({ description: 'S3 bucket name', examples: ['my-bucket'] }),
          ),
          s3_compatible_access_key: Type.Optional(
            Type.String({ description: 'S3-compatible Access Key.', examples: ['example'] }),
          ),
          s3_compatible_bucket: Type.Optional(
            Type.String({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] }),
          ),
          s3_compatible_endpoint: Type.Optional(
            Type.String({ description: 'S3-compatible endpoint', examples: ['mys3platform.com'] }),
          ),
          s3_compatible_region: Type.Optional(
            Type.String({ description: 'S3-compatible endpoint', examples: ['us-east-1'] }),
          ),
          s3_compatible_secret_key: Type.Optional(
            Type.String({ description: 'S3-compatible secret key' }),
          ),
          s3_region: Type.Optional(
            Type.String({ description: 'S3 region', examples: ['us-east-1'] }),
          ),
          server_certificate: Type.Optional(
            Type.Union([Type.Literal('require_match'), Type.Literal('allow_any')], {
              description: 'Remote server certificate',
              examples: ['require_match'],
            }),
          ),
          server_host_key: Type.Optional(
            Type.String({
              description:
                'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
              examples: ['[public key]'],
            }),
          ),
          server_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('ftp'),
                Type.Literal('sftp'),
                Type.Literal('s3'),
                Type.Literal('google_cloud_storage'),
                Type.Literal('webdav'),
                Type.Literal('wasabi'),
                Type.Literal('backblaze_b2'),
                Type.Literal('one_drive'),
                Type.Literal('rackspace'),
                Type.Literal('box'),
                Type.Literal('dropbox'),
                Type.Literal('google_drive'),
                Type.Literal('azure'),
                Type.Literal('sharepoint'),
                Type.Literal('s3_compatible'),
                Type.Literal('azure_files'),
                Type.Literal('files_agent'),
                Type.Literal('filebase'),
              ],
              { description: 'Remote server type.', examples: ['s3'] },
            ),
          ),
          ssl: Type.Optional(
            Type.Union(
              [
                Type.Literal('if_available'),
                Type.Literal('require'),
                Type.Literal('require_implicit'),
                Type.Literal('never'),
              ],
              { description: 'Should we require SSL?', examples: ['if_available'] },
            ),
          ),
          ssl_certificate: Type.Optional(Type.String({ description: 'SSL client certificate.' })),
          username: Type.Optional(
            Type.String({
              description: 'Remote server username.  Not needed for S3 buckets.',
              examples: ['user'],
            }),
          ),
          wasabi_access_key: Type.Optional(
            Type.String({ description: 'Wasabi access key.', examples: ['example'] }),
          ),
          wasabi_bucket: Type.Optional(
            Type.String({ description: 'Wasabi Bucket name', examples: ['my-bucket'] }),
          ),
          wasabi_region: Type.Optional(
            Type.String({ description: 'Wasabi region', examples: ['us-west-1'] }),
          ),
          wasabi_secret_key: Type.Optional(Type.String({ description: 'Wasabi secret key.' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RemoteServerEntitySchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RemoteServerEntitySchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          aws_access_key: Type.Optional(
            Type.String({ description: 'AWS Access Key.', examples: ['example'] }),
          ),
          aws_secret_key: Type.Optional(Type.String({ description: 'AWS secret key.' })),
          azure_blob_storage_access_key: Type.Optional(
            Type.String({ description: 'Azure Blob Storage secret key.' }),
          ),
          azure_blob_storage_account: Type.Optional(
            Type.String({
              description: 'Azure Blob Storage Account name',
              examples: ['storage-account-name'],
            }),
          ),
          azure_blob_storage_container: Type.Optional(
            Type.String({
              description: 'Azure Blob Storage Container name',
              examples: ['container-name'],
            }),
          ),
          azure_blob_storage_sas_token: Type.Optional(
            Type.String({
              description: 'Shared Access Signature (SAS) token',
              examples: ['storage-sas-token'],
            }),
          ),
          azure_files_storage_access_key: Type.Optional(
            Type.String({ description: 'Azure File Storage access key.' }),
          ),
          azure_files_storage_account: Type.Optional(
            Type.String({
              description: 'Azure File Storage Account name',
              examples: ['storage-account-name'],
            }),
          ),
          azure_files_storage_sas_token: Type.Optional(
            Type.String({
              description: 'Shared Access Signature (SAS) token',
              examples: ['storage-sas-token'],
            }),
          ),
          azure_files_storage_share_name: Type.Optional(
            Type.String({ description: 'Azure File Storage Share name', examples: ['share-name'] }),
          ),
          backblaze_b2_application_key: Type.Optional(
            Type.String({ description: 'Backblaze B2 Cloud Storage applicationKey.' }),
          ),
          backblaze_b2_bucket: Type.Optional(
            Type.String({
              description: 'Backblaze B2 Cloud Storage Bucket name',
              examples: ['my-bucket'],
            }),
          ),
          backblaze_b2_key_id: Type.Optional(
            Type.String({ description: 'Backblaze B2 Cloud Storage keyID.' }),
          ),
          backblaze_b2_s3_endpoint: Type.Optional(
            Type.String({
              description: 'Backblaze B2 Cloud Storage S3 Endpoint',
              examples: ['s3.us-west-001.backblazeb2.com'],
            }),
          ),
          enable_dedicated_ips: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filebase_access_key: Type.Optional(
            Type.String({ description: 'Filebase Access Key.', examples: ['example'] }),
          ),
          filebase_bucket: Type.Optional(
            Type.String({ description: 'Filebase Bucket name', examples: ['my-bucket'] }),
          ),
          filebase_secret_key: Type.Optional(Type.String({ description: 'Filebase secret key' })),
          files_agent_permission_set: Type.Optional(
            Type.Union(
              [Type.Literal('read_write'), Type.Literal('read_only'), Type.Literal('write_only')],
              {
                description:
                  'Local permissions for files agent. read_only, write_only, or read_write',
                examples: ['read_write'],
              },
            ),
          ),
          files_agent_root: Type.Optional(
            Type.String({ description: 'Agent local root path', examples: ['example'] }),
          ),
          google_cloud_storage_bucket: Type.Optional(
            Type.String({
              description: 'Google Cloud Storage bucket name',
              examples: ['my-bucket'],
            }),
          ),
          google_cloud_storage_credentials_json: Type.Optional(
            Type.String({
              description:
                'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
            }),
          ),
          google_cloud_storage_project_id: Type.Optional(
            Type.String({ description: 'Google Cloud Project ID', examples: ['my-project'] }),
          ),
          hostname: Type.Optional(
            Type.String({ description: 'Hostname or IP address', examples: ['remote-server.com'] }),
          ),
          max_connections: Type.Optional(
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
          name: Type.Optional(
            Type.String({
              description: 'Internal name for your reference',
              examples: ['My Remote server'],
            }),
          ),
          one_drive_account_type: Type.Optional(
            Type.Union([Type.Literal('personal'), Type.Literal('business_other')], {
              description: 'Either personal or business_other account types',
              examples: ['personal'],
            }),
          ),
          password: Type.Optional(Type.String({ description: 'Password if needed.' })),
          pin_to_site_region: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          port: Type.Optional(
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
          private_key: Type.Optional(Type.String({ description: 'Private key if needed.' })),
          private_key_passphrase: Type.Optional(
            Type.String({ description: 'Passphrase for private key if needed.' }),
          ),
          rackspace_api_key: Type.Optional(
            Type.String({
              description: 'Rackspace API key from the Rackspace Cloud Control Panel.',
            }),
          ),
          rackspace_container: Type.Optional(
            Type.String({
              description: 'The name of the container (top level directory) where files will sync.',
              examples: ['my-container'],
            }),
          ),
          rackspace_region: Type.Optional(
            Type.String({
              description:
                'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
              examples: ['dfw'],
            }),
          ),
          rackspace_username: Type.Optional(
            Type.String({
              description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
              examples: ['rackspaceuser'],
            }),
          ),
          reset_authentication: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          s3_bucket: Type.Optional(
            Type.String({ description: 'S3 bucket name', examples: ['my-bucket'] }),
          ),
          s3_compatible_access_key: Type.Optional(
            Type.String({ description: 'S3-compatible Access Key.', examples: ['example'] }),
          ),
          s3_compatible_bucket: Type.Optional(
            Type.String({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] }),
          ),
          s3_compatible_endpoint: Type.Optional(
            Type.String({ description: 'S3-compatible endpoint', examples: ['mys3platform.com'] }),
          ),
          s3_compatible_region: Type.Optional(
            Type.String({ description: 'S3-compatible endpoint', examples: ['us-east-1'] }),
          ),
          s3_compatible_secret_key: Type.Optional(
            Type.String({ description: 'S3-compatible secret key' }),
          ),
          s3_region: Type.Optional(
            Type.String({ description: 'S3 region', examples: ['us-east-1'] }),
          ),
          server_certificate: Type.Optional(
            Type.Union([Type.Literal('require_match'), Type.Literal('allow_any')], {
              description: 'Remote server certificate',
              examples: ['require_match'],
            }),
          ),
          server_host_key: Type.Optional(
            Type.String({
              description:
                'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
              examples: ['[public key]'],
            }),
          ),
          server_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('ftp'),
                Type.Literal('sftp'),
                Type.Literal('s3'),
                Type.Literal('google_cloud_storage'),
                Type.Literal('webdav'),
                Type.Literal('wasabi'),
                Type.Literal('backblaze_b2'),
                Type.Literal('one_drive'),
                Type.Literal('rackspace'),
                Type.Literal('box'),
                Type.Literal('dropbox'),
                Type.Literal('google_drive'),
                Type.Literal('azure'),
                Type.Literal('sharepoint'),
                Type.Literal('s3_compatible'),
                Type.Literal('azure_files'),
                Type.Literal('files_agent'),
                Type.Literal('filebase'),
              ],
              { description: 'Remote server type.', examples: ['s3'] },
            ),
          ),
          ssl: Type.Optional(
            Type.Union(
              [
                Type.Literal('if_available'),
                Type.Literal('require'),
                Type.Literal('require_implicit'),
                Type.Literal('never'),
              ],
              { description: 'Should we require SSL?', examples: ['if_available'] },
            ),
          ),
          ssl_certificate: Type.Optional(Type.String({ description: 'SSL client certificate.' })),
          username: Type.Optional(
            Type.String({
              description: 'Remote server username.  Not needed for S3 buckets.',
              examples: ['user'],
            }),
          ),
          wasabi_access_key: Type.Optional(
            Type.String({ description: 'Wasabi access key.', examples: ['example'] }),
          ),
          wasabi_bucket: Type.Optional(
            Type.String({ description: 'Wasabi Bucket name', examples: ['my-bucket'] }),
          ),
          wasabi_region: Type.Optional(
            Type.String({ description: 'Wasabi region', examples: ['us-west-1'] }),
          ),
          wasabi_secret_key: Type.Optional(Type.String({ description: 'Wasabi secret key.' })),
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
              schema: resolver(toStandardSchemaV1(RemoteServerConfigurationFileEntitySchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(RemoteServerConfigurationFileEntitySchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_token: Type.Optional(
            Type.String({ description: 'Files Agent API Token', examples: ['example'] }),
          ),
          config_version: Type.Optional(
            Type.String({ description: 'agent config version', examples: ['example'] }),
          ),
          hostname: Type.Optional(Type.String({ examples: ['example'] })),
          permission_set: Type.Optional(Type.String({ examples: ['full'] })),
          port: Type.Optional(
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
          private_key: Type.Optional(
            Type.String({ description: 'private key', examples: ['example'] }),
          ),
          public_key: Type.Optional(
            Type.String({ description: 'public key', examples: ['example'] }),
          ),
          root: Type.Optional(
            Type.String({ description: 'Agent local root path', examples: ['example'] }),
          ),
          server_host_key: Type.Optional(Type.String({ examples: ['example'] })),
          status: Type.Optional(
            Type.String({ description: 'either running or shutdown', examples: ['example'] }),
          ),
          subdomain: Type.Optional(Type.String({ examples: ['example'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { t, type UnwrapSchema } from 'elysia'
import { RemoteServerEntitySchema } from '../../components/schemas'

export const RemoteServersModel = {
  GetRemoteServersQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetRemoteServersResponse200: t.Array(RemoteServerEntitySchema),
  PostRemoteServersBody: t.Form({
    aws_access_key: t.Optional(t.String({ example: 'example', description: 'AWS Access Key.' })),
    aws_secret_key: t.Optional(t.String({ description: 'AWS secret key.' })),
    azure_blob_storage_access_key: t.Optional(
      t.String({ description: 'Azure Blob Storage secret key.' }),
    ),
    azure_blob_storage_account: t.Optional(
      t.String({ example: 'storage-account-name', description: 'Azure Blob Storage Account name' }),
    ),
    azure_blob_storage_container: t.Optional(
      t.String({ example: 'container-name', description: 'Azure Blob Storage Container name' }),
    ),
    azure_blob_storage_sas_token: t.Optional(
      t.String({
        example: 'storage-sas-token',
        description: 'Shared Access Signature (SAS) token',
      }),
    ),
    azure_files_storage_access_key: t.Optional(
      t.String({ description: 'Azure File Storage access key.' }),
    ),
    azure_files_storage_account: t.Optional(
      t.String({ example: 'storage-account-name', description: 'Azure File Storage Account name' }),
    ),
    azure_files_storage_sas_token: t.Optional(
      t.String({
        example: 'storage-sas-token',
        description: 'Shared Access Signature (SAS) token',
      }),
    ),
    azure_files_storage_share_name: t.Optional(
      t.String({ example: 'share-name', description: 'Azure File Storage Share name' }),
    ),
    backblaze_b2_application_key: t.Optional(
      t.String({ description: 'Backblaze B2 Cloud Storage applicationKey.' }),
    ),
    backblaze_b2_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Backblaze B2 Cloud Storage Bucket name' }),
    ),
    backblaze_b2_key_id: t.Optional(t.String({ description: 'Backblaze B2 Cloud Storage keyID.' })),
    backblaze_b2_s3_endpoint: t.Optional(
      t.String({
        example: 's3.us-west-001.backblazeb2.com',
        description: 'Backblaze B2 Cloud Storage S3 Endpoint',
      }),
    ),
    enable_dedicated_ips: t.Optional(
      t.BooleanString({
        example: true,
        description: '`true` if remote server only accepts connections from dedicated IPs',
      }),
    ),
    filebase_access_key: t.Optional(
      t.String({ example: 'example', description: 'Filebase Access Key.' }),
    ),
    filebase_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Filebase Bucket name' }),
    ),
    filebase_secret_key: t.Optional(t.String({ description: 'Filebase secret key' })),
    files_agent_permission_set: t.Optional(
      t.UnionEnum(['read_write', 'read_only', 'write_only'], {
        example: 'read_write',
        description: 'Local permissions for files agent. read_only, write_only, or read_write',
        default: undefined,
      }),
    ),
    files_agent_root: t.Optional(
      t.String({ example: 'example', description: 'Agent local root path' }),
    ),
    google_cloud_storage_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Google Cloud Storage bucket name' }),
    ),
    google_cloud_storage_credentials_json: t.Optional(
      t.String({
        description:
          'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
      }),
    ),
    google_cloud_storage_project_id: t.Optional(
      t.String({ example: 'my-project', description: 'Google Cloud Project ID' }),
    ),
    hostname: t.Optional(
      t.String({ example: 'remote-server.com', description: 'Hostname or IP address' }),
    ),
    max_connections: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'My Remote server', description: 'Internal name for your reference' }),
    ),
    one_drive_account_type: t.Optional(
      t.UnionEnum(['personal', 'business_other'], {
        example: 'personal',
        description: 'Either personal or business_other account types',
        default: undefined,
      }),
    ),
    password: t.Optional(t.String({ description: 'Password if needed.' })),
    pin_to_site_region: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Port for remote server.  Not needed for S3.',
      }),
    ),
    private_key: t.Optional(t.String({ description: 'Private key if needed.' })),
    private_key_passphrase: t.Optional(
      t.String({ description: 'Passphrase for private key if needed.' }),
    ),
    rackspace_api_key: t.Optional(
      t.String({ description: 'Rackspace API key from the Rackspace Cloud Control Panel.' }),
    ),
    rackspace_container: t.Optional(
      t.String({
        example: 'my-container',
        description: 'The name of the container (top level directory) where files will sync.',
      }),
    ),
    rackspace_region: t.Optional(
      t.String({
        example: 'dfw',
        description:
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
      }),
    ),
    rackspace_username: t.Optional(
      t.String({
        example: 'rackspaceuser',
        description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
      }),
    ),
    reset_authentication: t.Optional(
      t.BooleanString({ description: 'Reset authenticated account' }),
    ),
    s3_bucket: t.Optional(t.String({ example: 'my-bucket', description: 'S3 bucket name' })),
    s3_compatible_access_key: t.Optional(
      t.String({ example: 'example', description: 'S3-compatible Access Key.' }),
    ),
    s3_compatible_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'S3-compatible Bucket name' }),
    ),
    s3_compatible_endpoint: t.Optional(
      t.String({ example: 'mys3platform.com', description: 'S3-compatible endpoint' }),
    ),
    s3_compatible_region: t.Optional(
      t.String({ example: 'us-east-1', description: 'S3-compatible endpoint' }),
    ),
    s3_compatible_secret_key: t.Optional(t.String({ description: 'S3-compatible secret key' })),
    s3_region: t.Optional(t.String({ example: 'us-east-1', description: 'S3 region' })),
    server_certificate: t.Optional(
      t.UnionEnum(['require_match', 'allow_any'], {
        example: 'require_match',
        description: 'Remote server certificate',
        default: undefined,
      }),
    ),
    server_host_key: t.Optional(
      t.String({
        example: '[public key]',
        description:
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
      }),
    ),
    server_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 's3', description: 'Remote server type.', default: undefined },
      ),
    ),
    ssl: t.Optional(
      t.UnionEnum(['if_available', 'require', 'require_implicit', 'never'], {
        example: 'if_available',
        description: 'Should we require SSL?',
        default: undefined,
      }),
    ),
    ssl_certificate: t.Optional(t.String({ description: 'SSL client certificate.' })),
    username: t.Optional(
      t.String({
        example: 'user',
        description: 'Remote server username.  Not needed for S3 buckets.',
      }),
    ),
    wasabi_access_key: t.Optional(
      t.String({ example: 'example', description: 'Wasabi access key.' }),
    ),
    wasabi_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Wasabi Bucket name' }),
    ),
    wasabi_region: t.Optional(t.String({ example: 'us-west-1', description: 'Wasabi region' })),
    wasabi_secret_key: t.Optional(t.String({ description: 'Wasabi secret key.' })),
  }),
  GetRemoteServersIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteRemoteServersIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchRemoteServersIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchRemoteServersIdBody: t.Form({
    aws_access_key: t.Optional(t.String({ example: 'example', description: 'AWS Access Key.' })),
    aws_secret_key: t.Optional(t.String({ description: 'AWS secret key.' })),
    azure_blob_storage_access_key: t.Optional(
      t.String({ description: 'Azure Blob Storage secret key.' }),
    ),
    azure_blob_storage_account: t.Optional(
      t.String({ example: 'storage-account-name', description: 'Azure Blob Storage Account name' }),
    ),
    azure_blob_storage_container: t.Optional(
      t.String({ example: 'container-name', description: 'Azure Blob Storage Container name' }),
    ),
    azure_blob_storage_sas_token: t.Optional(
      t.String({
        example: 'storage-sas-token',
        description: 'Shared Access Signature (SAS) token',
      }),
    ),
    azure_files_storage_access_key: t.Optional(
      t.String({ description: 'Azure File Storage access key.' }),
    ),
    azure_files_storage_account: t.Optional(
      t.String({ example: 'storage-account-name', description: 'Azure File Storage Account name' }),
    ),
    azure_files_storage_sas_token: t.Optional(
      t.String({
        example: 'storage-sas-token',
        description: 'Shared Access Signature (SAS) token',
      }),
    ),
    azure_files_storage_share_name: t.Optional(
      t.String({ example: 'share-name', description: 'Azure File Storage Share name' }),
    ),
    backblaze_b2_application_key: t.Optional(
      t.String({ description: 'Backblaze B2 Cloud Storage applicationKey.' }),
    ),
    backblaze_b2_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Backblaze B2 Cloud Storage Bucket name' }),
    ),
    backblaze_b2_key_id: t.Optional(t.String({ description: 'Backblaze B2 Cloud Storage keyID.' })),
    backblaze_b2_s3_endpoint: t.Optional(
      t.String({
        example: 's3.us-west-001.backblazeb2.com',
        description: 'Backblaze B2 Cloud Storage S3 Endpoint',
      }),
    ),
    enable_dedicated_ips: t.Optional(
      t.BooleanString({
        example: true,
        description: '`true` if remote server only accepts connections from dedicated IPs',
      }),
    ),
    filebase_access_key: t.Optional(
      t.String({ example: 'example', description: 'Filebase Access Key.' }),
    ),
    filebase_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Filebase Bucket name' }),
    ),
    filebase_secret_key: t.Optional(t.String({ description: 'Filebase secret key' })),
    files_agent_permission_set: t.Optional(
      t.UnionEnum(['read_write', 'read_only', 'write_only'], {
        example: 'read_write',
        description: 'Local permissions for files agent. read_only, write_only, or read_write',
        default: undefined,
      }),
    ),
    files_agent_root: t.Optional(
      t.String({ example: 'example', description: 'Agent local root path' }),
    ),
    google_cloud_storage_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Google Cloud Storage bucket name' }),
    ),
    google_cloud_storage_credentials_json: t.Optional(
      t.String({
        description:
          'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
      }),
    ),
    google_cloud_storage_project_id: t.Optional(
      t.String({ example: 'my-project', description: 'Google Cloud Project ID' }),
    ),
    hostname: t.Optional(
      t.String({ example: 'remote-server.com', description: 'Hostname or IP address' }),
    ),
    max_connections: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'My Remote server', description: 'Internal name for your reference' }),
    ),
    one_drive_account_type: t.Optional(
      t.UnionEnum(['personal', 'business_other'], {
        example: 'personal',
        description: 'Either personal or business_other account types',
        default: undefined,
      }),
    ),
    password: t.Optional(t.String({ description: 'Password if needed.' })),
    pin_to_site_region: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Port for remote server.  Not needed for S3.',
      }),
    ),
    private_key: t.Optional(t.String({ description: 'Private key if needed.' })),
    private_key_passphrase: t.Optional(
      t.String({ description: 'Passphrase for private key if needed.' }),
    ),
    rackspace_api_key: t.Optional(
      t.String({ description: 'Rackspace API key from the Rackspace Cloud Control Panel.' }),
    ),
    rackspace_container: t.Optional(
      t.String({
        example: 'my-container',
        description: 'The name of the container (top level directory) where files will sync.',
      }),
    ),
    rackspace_region: t.Optional(
      t.String({
        example: 'dfw',
        description:
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
      }),
    ),
    rackspace_username: t.Optional(
      t.String({
        example: 'rackspaceuser',
        description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
      }),
    ),
    reset_authentication: t.Optional(
      t.BooleanString({ description: 'Reset authenticated account' }),
    ),
    s3_bucket: t.Optional(t.String({ example: 'my-bucket', description: 'S3 bucket name' })),
    s3_compatible_access_key: t.Optional(
      t.String({ example: 'example', description: 'S3-compatible Access Key.' }),
    ),
    s3_compatible_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'S3-compatible Bucket name' }),
    ),
    s3_compatible_endpoint: t.Optional(
      t.String({ example: 'mys3platform.com', description: 'S3-compatible endpoint' }),
    ),
    s3_compatible_region: t.Optional(
      t.String({ example: 'us-east-1', description: 'S3-compatible endpoint' }),
    ),
    s3_compatible_secret_key: t.Optional(t.String({ description: 'S3-compatible secret key' })),
    s3_region: t.Optional(t.String({ example: 'us-east-1', description: 'S3 region' })),
    server_certificate: t.Optional(
      t.UnionEnum(['require_match', 'allow_any'], {
        example: 'require_match',
        description: 'Remote server certificate',
        default: undefined,
      }),
    ),
    server_host_key: t.Optional(
      t.String({
        example: '[public key]',
        description:
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
      }),
    ),
    server_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 's3', description: 'Remote server type.', default: undefined },
      ),
    ),
    ssl: t.Optional(
      t.UnionEnum(['if_available', 'require', 'require_implicit', 'never'], {
        example: 'if_available',
        description: 'Should we require SSL?',
        default: undefined,
      }),
    ),
    ssl_certificate: t.Optional(t.String({ description: 'SSL client certificate.' })),
    username: t.Optional(
      t.String({
        example: 'user',
        description: 'Remote server username.  Not needed for S3 buckets.',
      }),
    ),
    wasabi_access_key: t.Optional(
      t.String({ example: 'example', description: 'Wasabi access key.' }),
    ),
    wasabi_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Wasabi Bucket name' }),
    ),
    wasabi_region: t.Optional(t.String({ example: 'us-west-1', description: 'Wasabi region' })),
    wasabi_secret_key: t.Optional(t.String({ description: 'Wasabi secret key.' })),
  }),
  GetRemoteServersIdConfigurationFileParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PostRemoteServersIdConfigurationFileParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PostRemoteServersIdConfigurationFileBody: t.Form({
    api_token: t.Optional(t.String({ example: 'example', description: 'Files Agent API Token' })),
    config_version: t.Optional(
      t.String({ example: 'example', description: 'agent config version' }),
    ),
    hostname: t.Optional(t.String({ example: 'example' })),
    permission_set: t.Optional(t.String({ example: 'full' })),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Incoming port for files agent connections',
      }),
    ),
    private_key: t.Optional(t.String({ example: 'example', description: 'private key' })),
    public_key: t.Optional(t.String({ example: 'example', description: 'public key' })),
    root: t.Optional(t.String({ example: 'example', description: 'Agent local root path' })),
    server_host_key: t.Optional(t.String({ example: 'example' })),
    status: t.Optional(t.String({ example: 'example', description: 'either running or shutdown' })),
    subdomain: t.Optional(t.String({ example: 'example' })),
  }),
} as const

export type RemoteServersModel = {
  [k in keyof typeof RemoteServersModel]: UnwrapSchema<(typeof RemoteServersModel)[k]>
}

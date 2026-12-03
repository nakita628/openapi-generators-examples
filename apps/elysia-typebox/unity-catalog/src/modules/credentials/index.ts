import { Elysia } from 'elysia'
import {
  AwsIamRoleArnSchema,
  AwsIamRoleRequestSchema,
  AwsIamRoleResponseSchema,
  CreateCredentialRequestSchema,
  CredentialInfoSchema,
  CredentialPurposeSchema,
  ListCredentialsResponseSchema,
  S3AssumeRoleSchema,
  S3CompatibleRequestSchema,
  S3CompatibleResponseSchema,
  S3CompatibleS3EndpointSchema,
  UpdateCredentialRequestSchema,
} from '../../components/schemas'
import { CredentialsModel } from './model'

export const credentials = new Elysia()
  .model({
    AwsIamRoleArn: AwsIamRoleArnSchema,
    AwsIamRoleRequest: AwsIamRoleRequestSchema,
    AwsIamRoleResponse: AwsIamRoleResponseSchema,
    CreateCredentialRequest: CreateCredentialRequestSchema,
    CredentialInfo: CredentialInfoSchema,
    CredentialPurpose: CredentialPurposeSchema,
    ListCredentialsResponse: ListCredentialsResponseSchema,
    S3AssumeRole: S3AssumeRoleSchema,
    S3CompatibleRequest: S3CompatibleRequestSchema,
    S3CompatibleResponse: S3CompatibleResponseSchema,
    S3CompatibleS3Endpoint: S3CompatibleS3EndpointSchema,
    UpdateCredentialRequest: UpdateCredentialRequestSchema,
  })
  .get('/credentials', ({ query }) => { throw new Error('Not implemented') }, {
    query: CredentialsModel.listCredentialsQuery,
    response: { 200: 'ListCredentialsResponse' },
    detail: {
      tags: ['Credentials'],
      summary: 'List credentials',
      description:
        'Gets an array of credentials (as __CredentialInfo__ objects).\nThe array is limited to only those credentials the caller has permission to access.\nIf the caller is a metastore admin, retrieval of credentials is unrestricted.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      operationId: 'listCredentials',
    },
  })
  .post('/credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCredentialRequest',
    response: { 200: 'CredentialInfo' },
    detail: {
      tags: ['Credentials'],
      summary: 'Create a credential',
      description:
        "Creates a new credential. The credential type is determined by which credential field is set.\nSet exactly one of `aws_iam_role` and `s3_compatible`; otherwise the request fails with\n`INVALID_ARGUMENT`.\n\nEXPERIMENTAL: `s3_compatible` is available only when the server property\n`server.s3-compatible-storage.enabled` is `true`. Otherwise a create or update request that\nsets `s3_compatible`, and vending for a path under one, fail with `INVALID_ARGUMENT`; other\nupdates, reads, lists and deletes of existing ones still work. An `s3_compatible`\ncredential holds an access key pair of S3-compatible storage and the storage's S3 endpoint.\n`s3_endpoint` and `assume_role.sts_endpoint` are http or https URLs with a host, and\nwithout user info, a query or a fragment; other values fail with `INVALID_ARGUMENT`. With\n`assume_role`, the key pair signs AssumeRole on the storage's STS, and Unity Catalog vends\nshort-lived credentials scoped to the requested path and privilege. Without it, the server\nproperty `server.s3-compatible-storage.static-key-vending` decides what clients receive:\n\n* `endpoint-only` (default): the S3 endpoint and region, but no keys; engines bring their\n  own.\n* `static-key`: the key pair itself. It is not scoped to the requested path or privilege,\n  and changing Unity Catalog permissions does not revoke a key pair already vended.\n\nVends with keys (`assume_role` sessions and `static-key` key pairs) suit only servers whose\nclients all read `s3_endpoint`: a client that does not would send the keys to AWS S3.\nWithout `assume_role`, in both modes the vended `expiration_time` is a refetch time an hour\nahead, not when the keys expire, and the Iceberg REST table config of a `static-key` vend\ncarries no expiration. A running client need not fetch again then; the UC Hadoop connector\npicks up a changed endpoint on its first table load after `expiration_time`. The external\nlocations of an `s3_compatible` credential must be `s3://` paths. Paths stay\n`s3://<bucket>/<path>` everywhere: a path reaches the storage of the credential of the\nexternal location covering it, so one bucket name can be on several storage systems under\ndifferent, non-overlapping locations.",
      operationId: 'createCredential',
    },
  })
  .get('/credentials/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: CredentialsModel.getCredentialParams,
    response: { 200: 'CredentialInfo' },
    detail: {
      tags: ['Credentials'],
      summary: 'Get a credential',
      description:
        'Gets a credential from the metastore.\nThe caller must be a metastore admin, the owner of the credential, or have some permission on the credential.\n',
      operationId: 'getCredential',
    },
  })
  .delete('/credentials/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CredentialsModel.deleteCredentialParams,
    query: CredentialsModel.deleteCredentialQuery,
    response: { 200: CredentialsModel.deleteCredentialResponse200 },
    detail: {
      tags: ['Credentials'],
      summary: 'Delete a credential',
      description:
        'Deletes a credential from the metastore.\nThe caller must be a metastore admin, the credential owner,\nor have MANAGE on the credential.',
      operationId: 'deleteCredential',
    },
  })
  .patch('/credentials/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CredentialsModel.updateCredentialParams,
    body: 'UpdateCredentialRequest',
    response: { 200: 'CredentialInfo' },
    detail: {
      tags: ['Credentials'],
      summary: 'Update a credential',
      description:
        'Updates a credential.\nThe caller must be a metastore admin, the credential owner,\nor have MANAGE on the credential.\nSet at most one of `aws_iam_role` and `s3_compatible`; setting both fails with\n`INVALID_ARGUMENT`. Either one replaces the stored credential as a whole, with no field-level\nmerge, and can change its type: an `s3_compatible` update carries `secret_access_key` again,\nand leaving out `assume_role` removes it. Updates without either, such as of the name or\ncomment, keep the stored credential.\n\nEXPERIMENTAL: whoever may update a credential is trusted with where the data under it lives.\nChanging `s3_endpoint` of an `s3_compatible` credential moves data access for every path\nunder its external locations, including tables and volumes other principals own, to the new\nhost; changing `sts_endpoint` moves where their credentials are issued. The server itself\nconnects to both endpoints. An `s3_compatible` credential has only `s3://` external\nlocations: setting `s3_compatible` while a location outside `s3://` uses the credential,\nor creating or updating such a location to use it, fails with `INVALID_ARGUMENT`.',
      operationId: 'updateCredential',
    },
  })

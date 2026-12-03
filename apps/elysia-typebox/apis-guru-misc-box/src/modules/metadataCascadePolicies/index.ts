import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ConflictErrorSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileConflictSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  MetadataCascadePoliciesSchema,
  MetadataCascadePolicySchema,
} from '../../components/schemas'
import { MetadataCascadePoliciesModel } from './model'

export const metadataCascadePolicies = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ConflictError: ConflictErrorSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileConflict: FileConflictSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    MetadataCascadePolicies: MetadataCascadePoliciesSchema,
    MetadataCascadePolicy: MetadataCascadePolicySchema,
  })
  .get('/metadata_cascade_policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetadataCascadePoliciesModel.get_metadata_cascade_policiesQuery,
    response: {
      200: 'MetadataCascadePolicies',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata cascade policies'],
      summary: 'List metadata cascade policies',
      description:
        'Retrieves a list of all the metadata cascade policies\nthat are applied to a given folder. This can not be used on the root\nfolder with ID `0`.',
      operationId: 'get_metadata_cascade_policies',
    },
  })
  .post('/metadata_cascade_policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: MetadataCascadePoliciesModel.post_metadata_cascade_policiesBody,
    response: {
      201: 'MetadataCascadePolicy',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ConflictError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata cascade policies'],
      summary: 'Create metadata cascade policy',
      description:
        'Creates a new metadata cascade policy that applies a given\nmetadata template to a given folder and automatically\ncascades it down to any files within that folder.\n\nIn order for the policy to be applied a metadata instance must first\nbe applied to the folder the policy is to be applied to.',
      operationId: 'post_metadata_cascade_policies',
    },
  })
  .get('/metadata_cascade_policies/:metadata_cascade_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataCascadePoliciesModel.get_metadata_cascade_policies_idParams,
    response: { 200: 'MetadataCascadePolicy', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata cascade policies'],
      summary: 'Get metadata cascade policy',
      description: 'Retrieve a specific metadata cascade policy assigned to a folder.',
      operationId: 'get_metadata_cascade_policies_id',
    },
  })
  .delete('/metadata_cascade_policies/:metadata_cascade_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataCascadePoliciesModel.delete_metadata_cascade_policies_idParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata cascade policies'],
      summary: 'Remove metadata cascade policy',
      description: 'Deletes a metadata cascade policy.',
      operationId: 'delete_metadata_cascade_policies_id',
    },
  })
  .post('/metadata_cascade_policies/:metadata_cascade_policy_id/apply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MetadataCascadePoliciesModel.post_metadata_cascade_policies_id_applyParams,
    body: MetadataCascadePoliciesModel.post_metadata_cascade_policies_id_applyBody,
    response: { 202: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata cascade policies'],
      summary: 'Force-apply metadata cascade policy to folder',
      description:
        'Force the metadata on a folder with a metadata cascade policy to be applied to\nall of its children. This can be used after creating a new cascade policy to\nenforce the metadata to be cascaded down to all existing files within that\nfolder.',
      operationId: 'post_metadata_cascade_policies_id_apply',
    },
  })

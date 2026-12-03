import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AccountIdListSchema,
  DocumentLimitExceededSchema,
  DocumentNameSchema,
  DocumentPermissionLimitSchema,
  DocumentPermissionTypeSchema,
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidPermissionTypeSchema,
  ModifyDocumentPermissionRequestSchema,
  ModifyDocumentPermissionResponseSchema,
  SharedDocumentVersionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmModifydocumentpermissionModel } from './model'

export const xAmzTargetAmazonssmModifydocumentpermission = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AccountIdList: AccountIdListSchema,
    DocumentLimitExceeded: DocumentLimitExceededSchema,
    DocumentName: DocumentNameSchema,
    DocumentPermissionLimit: DocumentPermissionLimitSchema,
    DocumentPermissionType: DocumentPermissionTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDocument: InvalidDocumentSchema,
    InvalidPermissionType: InvalidPermissionTypeSchema,
    ModifyDocumentPermissionRequest: ModifyDocumentPermissionRequestSchema,
    ModifyDocumentPermissionResponse: ModifyDocumentPermissionResponseSchema,
    SharedDocumentVersion: SharedDocumentVersionSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.ModifyDocumentPermission', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmModifydocumentpermissionModel.ModifyDocumentPermissionHeaders,
    body: 'ModifyDocumentPermissionRequest',
    response: {
      200: 'ModifyDocumentPermissionResponse',
      480: 'InternalServerError',
      481: 'InvalidDocument',
      482: 'InvalidPermissionType',
      483: 'DocumentPermissionLimit',
      484: 'DocumentLimitExceeded',
    },
    detail: {
      tags: [],
      description:
        'Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify <i>All</i> as the account ID.',
      operationId: 'ModifyDocumentPermission',
    },
  })

import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AccountIdListSchema,
  AccountSharingInfoSchema,
  AccountSharingInfoListSchema,
  DescribeDocumentPermissionRequestSchema,
  DescribeDocumentPermissionResponseSchema,
  DocumentNameSchema,
  DocumentPermissionMaxResultsSchema,
  DocumentPermissionTypeSchema,
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentOperationSchema,
  InvalidNextTokenSchema,
  InvalidPermissionTypeSchema,
  NextTokenSchema,
  SharedDocumentVersionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribedocumentpermissionModel } from './model'

export const xAmzTargetAmazonssmDescribedocumentpermission = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AccountIdList: AccountIdListSchema,
    AccountSharingInfo: AccountSharingInfoSchema,
    AccountSharingInfoList: AccountSharingInfoListSchema,
    DescribeDocumentPermissionRequest: DescribeDocumentPermissionRequestSchema,
    DescribeDocumentPermissionResponse: DescribeDocumentPermissionResponseSchema,
    DocumentName: DocumentNameSchema,
    DocumentPermissionMaxResults: DocumentPermissionMaxResultsSchema,
    DocumentPermissionType: DocumentPermissionTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDocument: InvalidDocumentSchema,
    InvalidDocumentOperation: InvalidDocumentOperationSchema,
    InvalidNextToken: InvalidNextTokenSchema,
    InvalidPermissionType: InvalidPermissionTypeSchema,
    NextToken: NextTokenSchema,
    SharedDocumentVersion: SharedDocumentVersionSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DescribeDocumentPermission', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDescribedocumentpermissionModel.DescribeDocumentPermissionHeaders,
    body: 'DescribeDocumentPermissionRequest',
    response: {
      200: 'DescribeDocumentPermissionResponse',
      480: 'InternalServerError',
      481: 'InvalidDocument',
      482: 'InvalidNextToken',
      483: 'InvalidPermissionType',
      484: 'InvalidDocumentOperation',
    },
    detail: {
      tags: [],
      description:
        "Describes the permissions for a Amazon Web Services Systems Manager document (SSM document). If you created the document, you are the owner. If a document is shared, it can either be shared privately (by specifying a user's Amazon Web Services account ID) or publicly (<i>All</i>). ",
      operationId: 'DescribeDocumentPermission',
    },
  })

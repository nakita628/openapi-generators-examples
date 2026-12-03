import { Elysia, t } from 'elysia'
import {
  CreateVolumePermissionSchema,
  CreateVolumePermissionListSchema,
  PermissionGroupSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifysnapshotattributeModel } from './model'

export const actionModifysnapshotattribute = new Elysia()
  .model({
    CreateVolumePermission: CreateVolumePermissionSchema,
    CreateVolumePermissionList: CreateVolumePermissionListSchema,
    PermissionGroup: PermissionGroupSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifySnapshotAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysnapshotattributeModel.GET_ModifySnapshotAttributeQuery,
    headers: ActionModifysnapshotattributeModel.GET_ModifySnapshotAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds or removes permission settings for the specified snapshot. You may add or remove specified Amazon Web Services account IDs from a snapshot\'s list of create volume permissions, but you cannot do both in a single operation. If you need to both add and remove account IDs for a snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot in a single operation.</p> <p>Encrypted snapshots and snapshots with Amazon Web Services Marketplace product codes cannot be made public. Snapshots encrypted with your default KMS key cannot be shared with other accounts.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_ModifySnapshotAttribute',
    },
  })
  .post('/#Action=ModifySnapshotAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysnapshotattributeModel.POST_ModifySnapshotAttributeQuery,
    headers: ActionModifysnapshotattributeModel.POST_ModifySnapshotAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds or removes permission settings for the specified snapshot. You may add or remove specified Amazon Web Services account IDs from a snapshot\'s list of create volume permissions, but you cannot do both in a single operation. If you need to both add and remove account IDs for a snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot in a single operation.</p> <p>Encrypted snapshots and snapshots with Amazon Web Services Marketplace product codes cannot be made public. Snapshots encrypted with your default KMS key cannot be shared with other accounts.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_ModifySnapshotAttribute',
    },
  })

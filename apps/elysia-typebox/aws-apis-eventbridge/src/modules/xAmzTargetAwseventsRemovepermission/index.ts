import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  ConcurrentModificationExceptionSchema,
  InternalExceptionSchema,
  NonPartnerEventBusNameSchema,
  OperationDisabledExceptionSchema,
  RemovePermissionRequestSchema,
  ResourceNotFoundExceptionSchema,
  StatementIdSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsRemovepermissionModel } from './model'

export const xAmzTargetAwseventsRemovepermission = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InternalException: InternalExceptionSchema,
    NonPartnerEventBusName: NonPartnerEventBusNameSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    RemovePermissionRequest: RemovePermissionRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatementId: StatementIdSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.RemovePermission', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsRemovepermissionModel.RemovePermissionHeaders,
    body: 'RemovePermissionRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InternalException',
      482: 'ConcurrentModificationException',
      483: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        'Revokes the permission of another Amazon Web Services account to be able to put events to the specified event bus. Specify the account to revoke by the <code>StatementId</code> value that you associated with the account when you granted it permission with <code>PutPermission</code>. You can find the <code>StatementId</code> by using <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_DescribeEventBus.html">DescribeEventBus</a>.',
      operationId: 'RemovePermission',
    },
  })

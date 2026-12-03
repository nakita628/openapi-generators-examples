import { Elysia } from 'elysia'
import {
  ArnSchema,
  BoolSchema,
  DescribeCrossAccountAccessRoleResponseSchema,
  InternalExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceDescribecrossaccountaccessroleModel } from './model'

export const xAmzTargetInspectorserviceDescribecrossaccountaccessrole = new Elysia()
  .model({
    Arn: ArnSchema,
    Bool: BoolSchema,
    DescribeCrossAccountAccessRoleResponse: DescribeCrossAccountAccessRoleResponseSchema,
    InternalException: InternalExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole', ({ headers }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetInspectorserviceDescribecrossaccountaccessroleModel.DescribeCrossAccountAccessRoleHeaders,
    response: { 200: 'DescribeCrossAccountAccessRoleResponse', 480: 'InternalException' },
    detail: {
      tags: [],
      description:
        'Describes the IAM role that enables Amazon Inspector to access your AWS account.',
      operationId: 'DescribeCrossAccountAccessRole',
    },
  })

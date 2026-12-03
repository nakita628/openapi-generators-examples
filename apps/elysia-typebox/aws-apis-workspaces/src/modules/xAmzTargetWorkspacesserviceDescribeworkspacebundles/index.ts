import { Elysia } from 'elysia'
import {
  BundleIdSchema,
  BundleIdListSchema,
  BundleListSchema,
  BundleOwnerSchema,
  BundleTypeSchema,
  ComputeSchema,
  ComputeTypeSchema,
  DescribeWorkspaceBundlesRequestSchema,
  DescribeWorkspaceBundlesResultSchema,
  DescriptionSchema,
  InvalidParameterValuesExceptionSchema,
  NonEmptyStringSchema,
  PaginationTokenSchema,
  RootStorageSchema,
  TimestampSchema,
  UserStorageSchema,
  WorkspaceBundleSchema,
  WorkspaceBundleStateSchema,
  WorkspaceImageIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeworkspacebundlesModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeworkspacebundles = new Elysia()
  .model({
    BundleId: BundleIdSchema,
    BundleIdList: BundleIdListSchema,
    BundleList: BundleListSchema,
    BundleOwner: BundleOwnerSchema,
    BundleType: BundleTypeSchema,
    Compute: ComputeSchema,
    ComputeType: ComputeTypeSchema,
    DescribeWorkspaceBundlesRequest: DescribeWorkspaceBundlesRequestSchema,
    DescribeWorkspaceBundlesResult: DescribeWorkspaceBundlesResultSchema,
    Description: DescriptionSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    PaginationToken: PaginationTokenSchema,
    RootStorage: RootStorageSchema,
    Timestamp: TimestampSchema,
    UserStorage: UserStorageSchema,
    WorkspaceBundle: WorkspaceBundleSchema,
    WorkspaceBundleState: WorkspaceBundleStateSchema,
    WorkspaceImageId: WorkspaceImageIdSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetWorkspacesserviceDescribeworkspacebundlesModel.DescribeWorkspaceBundlesQuery,
      headers:
        XAmzTargetWorkspacesserviceDescribeworkspacebundlesModel.DescribeWorkspaceBundlesHeaders,
      body: 'DescribeWorkspaceBundlesRequest',
      response: { 200: 'DescribeWorkspaceBundlesResult', 480: 'InvalidParameterValuesException' },
      detail: {
        tags: [],
        description:
          '<p>Retrieves a list that describes the available WorkSpace bundles.</p> <p>You can filter the results using either bundle ID or owner, but not both.</p>',
        operationId: 'DescribeWorkspaceBundles',
      },
    },
  )

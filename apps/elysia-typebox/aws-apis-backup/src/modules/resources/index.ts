import { Elysia } from 'elysia'
import {
  ARNSchema,
  BackupVaultNameSchema,
  DescribeProtectedResourceOutputSchema,
  InvalidParameterValueExceptionSchema,
  ListProtectedResourcesOutputSchema,
  ListRecoveryPointsByResourceOutputSchema,
  LongSchema,
  MissingParameterValueExceptionSchema,
  ProtectedResourceSchema,
  ProtectedResourcesListSchema,
  RecoveryPointByResourceSchema,
  RecoveryPointByResourceListSchema,
  RecoveryPointStatusSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  ServiceUnavailableExceptionSchema,
  BooleanSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .model({
    ARN: ARNSchema,
    BackupVaultName: BackupVaultNameSchema,
    DescribeProtectedResourceOutput: DescribeProtectedResourceOutputSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ListProtectedResourcesOutput: ListProtectedResourcesOutputSchema,
    ListRecoveryPointsByResourceOutput: ListRecoveryPointsByResourceOutputSchema,
    Long: LongSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    ProtectedResource: ProtectedResourceSchema,
    ProtectedResourcesList: ProtectedResourcesListSchema,
    RecoveryPointByResource: RecoveryPointByResourceSchema,
    RecoveryPointByResourceList: RecoveryPointByResourceListSchema,
    RecoveryPointStatus: RecoveryPointStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .get('/resources/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.DescribeProtectedResourceParams,
    headers: ResourcesModel.DescribeProtectedResourceHeaders,
    response: {
      200: 'DescribeProtectedResourceOutput',
      480: 'MissingParameterValueException',
      481: 'InvalidParameterValueException',
      482: 'ServiceUnavailableException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about a saved resource, including the last time it was backed up, its Amazon Resource Name (ARN), and the Amazon Web Services service type of the saved resource.',
      operationId: 'DescribeProtectedResource',
    },
  })
  .get('/resources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.ListProtectedResourcesQuery,
    headers: ResourcesModel.ListProtectedResourcesHeaders,
    response: {
      200: 'ListProtectedResourcesOutput',
      480: 'InvalidParameterValueException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns an array of resources successfully backed up by Backup, including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type.',
      operationId: 'ListProtectedResources',
    },
  })
  .get('/resources/:resourceArn/recovery-points', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.ListRecoveryPointsByResourceParams,
    query: ResourcesModel.ListRecoveryPointsByResourceQuery,
    headers: ResourcesModel.ListRecoveryPointsByResourceHeaders,
    response: {
      200: 'ListRecoveryPointsByResourceOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns detailed information about all the recovery points of the type specified by a resource Amazon Resource Name (ARN).</p> <note> <p>For Amazon EFS and Amazon EC2, this action only lists recovery points created by Backup.</p> </note>',
      operationId: 'ListRecoveryPointsByResource',
    },
  })

import { Elysia } from 'elysia'
import {
  ConnectorSchema,
  ConnectorCapabilitySchema,
  ConnectorCapabilityListSchema,
  ConnectorIdSchema,
  ConnectorListSchema,
  ConnectorStatusSchema,
  ConnectorVersionSchema,
  GetConnectorsRequestSchema,
  GetConnectorsResponseSchema,
  IpAddressSchema,
  MacAddressSchema,
  MaxResultsSchema,
  NextTokenSchema,
  TimestampSchema,
  UnauthorizedOperationExceptionSchema,
  VmManagerIdSchema,
  VmManagerNameSchema,
  VmManagerTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024GetconnectorsModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Getconnectors = new Elysia()
  .model({
    Connector: ConnectorSchema,
    ConnectorCapability: ConnectorCapabilitySchema,
    ConnectorCapabilityList: ConnectorCapabilityListSchema,
    ConnectorId: ConnectorIdSchema,
    ConnectorList: ConnectorListSchema,
    ConnectorStatus: ConnectorStatusSchema,
    ConnectorVersion: ConnectorVersionSchema,
    GetConnectorsRequest: GetConnectorsRequestSchema,
    GetConnectorsResponse: GetConnectorsResponseSchema,
    IpAddress: IpAddressSchema,
    MacAddress: MacAddressSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Timestamp: TimestampSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
    VmManagerId: VmManagerIdSchema,
    VmManagerName: VmManagerNameSchema,
    VmManagerType: VmManagerTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsservermigrationserviceV20161024GetconnectorsModel.GetConnectorsQuery,
      headers: XAmzTargetAwsservermigrationserviceV20161024GetconnectorsModel.GetConnectorsHeaders,
      body: 'GetConnectorsRequest',
      response: { 200: 'GetConnectorsResponse', 480: 'UnauthorizedOperationException' },
      detail: {
        tags: [],
        description: 'Describes the connectors registered with the Server Migration Service.',
        operationId: 'GetConnectors',
      },
    },
  )

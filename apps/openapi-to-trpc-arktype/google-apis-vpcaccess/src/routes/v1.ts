import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListConnectorsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  OperationSchema,
  SubnetSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'connectedProjects?': type('string[]').describe(
          'Output only. List of projects using the connector.',
        ),
        'ipCidrRange?': type('string').describe(
          'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
        ),
        'machineType?': type('string').describe(
          'Machine type of VM Instance underlying connector. Default is e2-micro',
        ),
        'maxInstances?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Maximum value of instances in autoscaling group underlying the connector.'),
        'maxThroughput?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Maximum throughput of the connector in Mbps. Default is 300, max is 1000.'),
        'minInstances?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Minimum value of instances in autoscaling group underlying the connector.'),
        'minThroughput?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Minimum throughput of the connector in Mbps. Default and min is 200.'),
        'network?': type('string').describe('Name of a VPC network.'),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'READY' | 'CREATING' | 'DELETING' | 'ERROR' | 'UPDATING'",
        ).describe('Output only. State of the VPC access connector.'),
        'subnet?': SubnetSchema.describe('The subnet in which to house the VPC Access Connector.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentConnectors: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConnectors: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'connectorId?': 'string',
        'connectedProjects?': type('string[]').describe(
          'Output only. List of projects using the connector.',
        ),
        'ipCidrRange?': type('string').describe(
          'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
        ),
        'machineType?': type('string').describe(
          'Machine type of VM Instance underlying connector. Default is e2-micro',
        ),
        'maxInstances?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Maximum value of instances in autoscaling group underlying the connector.'),
        'maxThroughput?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Maximum throughput of the connector in Mbps. Default is 300, max is 1000.'),
        'minInstances?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Minimum value of instances in autoscaling group underlying the connector.'),
        'minThroughput?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Minimum throughput of the connector in Mbps. Default and min is 200.'),
        'name?': type('string').describe(
          'The resource name in the format `projects/*/locations/*/connectors/*`.',
        ),
        'network?': type('string').describe('Name of a VPC network.'),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'READY' | 'CREATING' | 'DELETING' | 'ERROR' | 'UPDATING'",
        ).describe('Output only. State of the VPC access connector.'),
        'subnet?': SubnetSchema.describe('The subnet in which to house the VPC Access Connector.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

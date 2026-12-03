import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  StringSchema,
  ClusterSnapshotNotFoundFaultSchema,
  InvalidClusterSnapshotStateFaultSchema,
  NodeConfigurationOptionsMessageSchema,
  AccessToSnapshotDeniedFaultSchema,
  NodeConfigurationOptionsFilterNameSchema,
  OperatorTypeSchema,
} from '../components'

export const actionDescribeNodeConfigurationOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeNodeConfigurationOptions',
    describeRoute({
      operationId: 'GET_DescribeNodeConfigurationOptions',
      description:
        'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(NodeConfigurationOptionsMessageSchema) } },
        },
        '480': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '482': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'AccessToSnapshotDeniedFault',
          content: { 'text/xml': { schema: resolver(AccessToSnapshotDeniedFaultSchema) } },
        },
        '484': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ActionType: z.enum(['restore-cluster', 'recommend-node-config', 'resize-cluster']),
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        OwnerAccount: z.string().max(2147483647).exactOptional(),
        Filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    Name: z
                      .intersection(
                        NodeConfigurationOptionsFilterNameSchema,
                        z.any().meta({ description: 'The name of the element to filter.' }),
                      )
                      .exactOptional(),
                    Operator: z
                      .intersection(
                        OperatorTypeSchema,
                        z
                          .any()
                          .meta({
                            description:
                              "The filter operator. If filter Name is NodeType only the 'in' operator is supported. Provide one value to evaluate for 'eq', 'lt', 'le', 'gt', and 'ge'. Provide two values to evaluate for 'between'. Provide a list of values for 'in'.",
                          }),
                      )
                      .exactOptional(),
                    Values: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(StringSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              'List of values. Compare Name using Operator to Values. If filter Name is NumberOfNodes, then values can range from 0 to 200. If filter Name is EstimatedDiskUtilizationPercent, then values can range from 0 to 100. For example, filter NumberOfNodes (name) GT (operator) 3 (values).',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description: 'A set of elements to filter the returned node configurations.',
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('DescribeNodeConfigurationOptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeNodeConfigurationOptions',
    describeRoute({
      operationId: 'POST_DescribeNodeConfigurationOptions',
      description:
        'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(NodeConfigurationOptionsMessageSchema) } },
        },
        '480': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '482': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'AccessToSnapshotDeniedFault',
          content: { 'text/xml': { schema: resolver(AccessToSnapshotDeniedFaultSchema) } },
        },
        '484': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeNodeConfigurationOptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

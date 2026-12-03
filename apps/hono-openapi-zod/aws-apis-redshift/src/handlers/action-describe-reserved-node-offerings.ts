import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ReservedNodeOfferingNotFoundFaultSchema,
  UnsupportedOperationFaultSchema,
  DependentServiceUnavailableFaultSchema,
  ReservedNodeOfferingsMessageSchema,
} from '../components'

export const actionDescribeReservedNodeOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedNodeOfferings',
    describeRoute({
      operationId: 'GET_DescribeReservedNodeOfferings',
      description:
        '<p>Returns a list of the available reserved node offerings by Amazon Redshift with their descriptions including the node type, the fixed and recurring costs of reserving the node and duration the node will be reserved for you. These descriptions help you determine which reserve node offering you want to purchase. You then use the unique offering ID in you call to <a>PurchaseReservedNodeOffering</a> to reserve one or more nodes for your Amazon Redshift cluster. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReservedNodeOfferingsMessageSchema) } },
        },
        '480': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeOfferingNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
        '482': {
          description: 'DependentServiceUnavailableFault',
          content: { 'text/xml': { schema: resolver(DependentServiceUnavailableFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeReservedNodeOfferings'),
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
    '/#Action=DescribeReservedNodeOfferings',
    describeRoute({
      operationId: 'POST_DescribeReservedNodeOfferings',
      description:
        '<p>Returns a list of the available reserved node offerings by Amazon Redshift with their descriptions including the node type, the fixed and recurring costs of reserving the node and duration the node will be reserved for you. These descriptions help you determine which reserve node offering you want to purchase. You then use the unique offering ID in you call to <a>PurchaseReservedNodeOffering</a> to reserve one or more nodes for your Amazon Redshift cluster. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReservedNodeOfferingsMessageSchema) } },
        },
        '480': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeOfferingNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
        '482': {
          description: 'DependentServiceUnavailableFault',
          content: { 'text/xml': { schema: resolver(DependentServiceUnavailableFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedNodeOfferings'),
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

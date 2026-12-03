import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringSchema, ModifyVpcEndpointServiceConfigurationResultSchema } from '../components'

export const actionModifyVpcEndpointServiceConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpointServiceConfiguration',
    describeRoute({
      operationId: 'GET_ModifyVpcEndpointServiceConfiguration',
      description:
        '<p>Modifies the attributes of your VPC endpoint service configuration. You can change the Network Load Balancers or Gateway Load Balancers for your service, and you can specify whether acceptance is required for requests to connect to your endpoint service through an interface VPC endpoint.</p> <p>If you set or modify the private DNS name, you must prove that you own the private DNS domain name.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVpcEndpointServiceConfigurationResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        ServiceId: z.string(),
        PrivateDnsName: z.string().exactOptional(),
        RemovePrivateDnsName: z.stringbool().exactOptional(),
        AcceptanceRequired: z.stringbool().exactOptional(),
        AddNetworkLoadBalancerArn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        RemoveNetworkLoadBalancerArn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        AddGatewayLoadBalancerArn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        RemoveGatewayLoadBalancerArn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        AddSupportedIpAddressType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        RemoveSupportedIpAddressType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ModifyVpcEndpointServiceConfiguration'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=ModifyVpcEndpointServiceConfiguration',
    describeRoute({
      operationId: 'POST_ModifyVpcEndpointServiceConfiguration',
      description:
        '<p>Modifies the attributes of your VPC endpoint service configuration. You can change the Network Load Balancers or Gateway Load Balancers for your service, and you can specify whether acceptance is required for requests to connect to your endpoint service through an interface VPC endpoint.</p> <p>If you set or modify the private DNS name, you must prove that you own the private DNS domain name.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVpcEndpointServiceConfigurationResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyVpcEndpointServiceConfiguration'),
        Version: z.literal('2016-11-15'),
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

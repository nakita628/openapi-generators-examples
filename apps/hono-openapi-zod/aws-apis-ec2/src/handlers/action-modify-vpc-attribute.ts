import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionModifyVpcAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyVpcAttribute',
    describeRoute({
      operationId: 'GET_ModifyVpcAttribute',
      description: 'Modifies the specified attribute of the specified VPC.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        EnableDnsHostnames: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        EnableDnsSupport: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        VpcId: z.string(),
        EnableNetworkAddressUsageMetrics: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        Action: z.literal('ModifyVpcAttribute'),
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
    '/#Action=ModifyVpcAttribute',
    describeRoute({
      operationId: 'POST_ModifyVpcAttribute',
      description: 'Modifies the specified attribute of the specified VPC.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyVpcAttribute'), Version: z.literal('2016-11-15') }),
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

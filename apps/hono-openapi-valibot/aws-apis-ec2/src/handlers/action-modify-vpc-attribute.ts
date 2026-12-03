import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        EnableDnsHostnames: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        EnableDnsSupport: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        VpcId: v.string(),
        EnableNetworkAddressUsageMetrics: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        Action: v.literal('ModifyVpcAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('ModifyVpcAttribute'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

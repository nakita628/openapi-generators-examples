import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
      type({
        'EnableDnsHostnames?': type({
          'Value?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'EnableDnsSupport?': type({
          'Value?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        VpcId: 'string',
        'EnableNetworkAddressUsageMetrics?': type({
          'Value?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        Action: "'ModifyVpcAttribute'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'ModifyVpcAttribute'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

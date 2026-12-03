import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModifyVpcEndpointServicePayerResponsibilityResultSchema } from '../components'

export const actionModifyVpcEndpointServicePayerResponsibilityHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    describeRoute({
      operationId: 'GET_ModifyVpcEndpointServicePayerResponsibility',
      description: 'Modifies the payer responsibility for your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ModifyVpcEndpointServicePayerResponsibilityResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        ServiceId: 'string',
        PayerResponsibility: "'ServiceOwner'",
        Action: "'ModifyVpcEndpointServicePayerResponsibility'",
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
    '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    describeRoute({
      operationId: 'POST_ModifyVpcEndpointServicePayerResponsibility',
      description: 'Modifies the payer responsibility for your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ModifyVpcEndpointServicePayerResponsibilityResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'ModifyVpcEndpointServicePayerResponsibility'", Version: "'2016-11-15'" }),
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

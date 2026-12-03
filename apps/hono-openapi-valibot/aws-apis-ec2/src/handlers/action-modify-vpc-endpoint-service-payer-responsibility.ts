import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ServiceId: v.string(),
        PayerResponsibility: v.literal('ServiceOwner'),
        Action: v.literal('ModifyVpcEndpointServicePayerResponsibility'),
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
      v.object({
        Action: v.literal('ModifyVpcEndpointServicePayerResponsibility'),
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

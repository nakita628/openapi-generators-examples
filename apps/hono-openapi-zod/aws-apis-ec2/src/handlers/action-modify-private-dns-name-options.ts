import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModifyPrivateDnsNameOptionsResultSchema } from '../components'

export const actionModifyPrivateDnsNameOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyPrivateDnsNameOptions',
    describeRoute({
      operationId: 'GET_ModifyPrivateDnsNameOptions',
      description: 'Modifies the options for instance hostnames for the specified instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyPrivateDnsNameOptionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        InstanceId: z.string(),
        PrivateDnsHostnameType: z.enum(['ip-name', 'resource-name']).exactOptional(),
        EnableResourceNameDnsARecord: z.stringbool().exactOptional(),
        EnableResourceNameDnsAAAARecord: z.stringbool().exactOptional(),
        Action: z.literal('ModifyPrivateDnsNameOptions'),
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
    '/#Action=ModifyPrivateDnsNameOptions',
    describeRoute({
      operationId: 'POST_ModifyPrivateDnsNameOptions',
      description: 'Modifies the options for instance hostnames for the specified instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyPrivateDnsNameOptionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyPrivateDnsNameOptions'),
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

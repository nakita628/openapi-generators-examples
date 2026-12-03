import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        InstanceId: v.string(),
        PrivateDnsHostnameType: v.optional(v.picklist(['ip-name', 'resource-name'])),
        EnableResourceNameDnsARecord: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EnableResourceNameDnsAAAARecord: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyPrivateDnsNameOptions'),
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
      v.object({
        Action: v.literal('ModifyPrivateDnsNameOptions'),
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

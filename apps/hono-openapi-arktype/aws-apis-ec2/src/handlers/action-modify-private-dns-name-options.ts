import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        InstanceId: 'string',
        'PrivateDnsHostnameType?': "'ip-name' | 'resource-name'",
        'EnableResourceNameDnsARecord?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'EnableResourceNameDnsAAAARecord?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: "'ModifyPrivateDnsNameOptions'",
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
    validator('query', type({ Action: "'ModifyPrivateDnsNameOptions'", Version: "'2016-11-15'" })),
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

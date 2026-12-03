import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddIpamOperatingRegionSchema,
  ModifyIpamResultSchema,
  RemoveIpamOperatingRegionSchema,
} from '../components'

export const actionModifyIpamHandler = new Hono()
  .get(
    '/#Action=ModifyIpam',
    describeRoute({
      operationId: 'GET_ModifyIpam',
      description: 'Modify the configurations of an IPAM. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyIpamResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        IpamId: 'string',
        'Description?': 'string',
        'AddOperatingRegion?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AddIpamOperatingRegionSchema).array()).and(type('0 <= unknown[] <= 50')),
        ),
        'RemoveOperatingRegion?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(RemoveIpamOperatingRegionSchema).array()).and(type('0 <= unknown[] <= 50')),
        ),
        Action: "'ModifyIpam'",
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
    '/#Action=ModifyIpam',
    describeRoute({
      operationId: 'POST_ModifyIpam',
      description: 'Modify the configurations of an IPAM. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyIpamResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyIpam'", Version: "'2016-11-15'" })),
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

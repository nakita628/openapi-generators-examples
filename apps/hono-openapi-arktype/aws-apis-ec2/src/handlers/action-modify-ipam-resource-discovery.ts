import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddIpamOperatingRegionSchema,
  RemoveIpamOperatingRegionSchema,
  ModifyIpamResourceDiscoveryResultSchema,
} from '../components'

export const actionModifyIpamResourceDiscoveryHandler = new Hono()
  .get(
    '/#Action=ModifyIpamResourceDiscovery',
    describeRoute({
      operationId: 'GET_ModifyIpamResourceDiscovery',
      description:
        'Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyIpamResourceDiscoveryResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        IpamResourceDiscoveryId: 'string',
        'Description?': 'string',
        'AddOperatingRegion?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AddIpamOperatingRegionSchema).array()).and(type('0 <= unknown[] <= 50')),
        ),
        'RemoveOperatingRegion?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(RemoveIpamOperatingRegionSchema).array()).and(type('0 <= unknown[] <= 50')),
        ),
        Action: "'ModifyIpamResourceDiscovery'",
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
    '/#Action=ModifyIpamResourceDiscovery',
    describeRoute({
      operationId: 'POST_ModifyIpamResourceDiscovery',
      description:
        'Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyIpamResourceDiscoveryResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyIpamResourceDiscovery'", Version: "'2016-11-15'" })),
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

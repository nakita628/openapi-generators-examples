import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TrafficMirrorNetworkServiceSchema } from '../components'

export const actionModifyTrafficMirrorFilterNetworkServicesHandler = new Hono()
  .get(
    '/#Action=ModifyTrafficMirrorFilterNetworkServices',
    sValidator(
      'query',
      type({
        TrafficMirrorFilterId: 'string',
        'AddNetworkService?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TrafficMirrorNetworkServiceSchema).and('unknown')).array(),
        ),
        'RemoveNetworkService?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TrafficMirrorNetworkServiceSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyTrafficMirrorFilterNetworkServices'",
        Version: "'2016-11-15'",
      }),
    ),
    sValidator(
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
    '/#Action=ModifyTrafficMirrorFilterNetworkServices',
    sValidator(
      'query',
      type({ Action: "'ModifyTrafficMirrorFilterNetworkServices'", Version: "'2016-11-15'" }),
    ),
    sValidator(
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

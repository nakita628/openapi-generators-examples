import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DedicatedHostIdSchema } from '../components'

export const actionModifyHostsHandler = new Hono()
  .get(
    '/#Action=ModifyHosts',
    sValidator(
      'query',
      type({
        'AutoPlacement?': "'on' | 'off'",
        HostId: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(DedicatedHostIdSchema).and('unknown')).array(),
        ),
        'HostRecovery?': "'on' | 'off'",
        'InstanceType?': 'string',
        'InstanceFamily?': 'string',
        'HostMaintenance?': "'on' | 'off'",
        Action: "'ModifyHosts'",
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
    '/#Action=ModifyHosts',
    sValidator('query', type({ Action: "'ModifyHosts'", Version: "'2016-11-15'" })),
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

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const firmwareHandler = new Hono()
  .get(
    '/firmware/:firmware_hash/accounts',
    sValidator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/config-issues',
    sValidator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/expired-certs',
    sValidator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/private-keys',
    sValidator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/risk',
    sValidator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/weak-certs',
    sValidator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/weak-keys',
    sValidator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

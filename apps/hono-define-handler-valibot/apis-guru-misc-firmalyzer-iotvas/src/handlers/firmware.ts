import { Hono } from 'hono'
import {
  getFirmwareFirmwareHashAccountsHandler,
  getFirmwareFirmwareHashConfigIssuesHandler,
  getFirmwareFirmwareHashExpiredCertsHandler,
  getFirmwareFirmwareHashPrivateKeysHandler,
  getFirmwareFirmwareHashRiskHandler,
  getFirmwareFirmwareHashWeakCertsHandler,
  getFirmwareFirmwareHashWeakKeysHandler,
} from '../routes'

export const firmwareHandler = new Hono()
  .get(
    '/firmware/:firmware_hash/accounts',
    getFirmwareFirmwareHashAccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/firmware/:firmware_hash/config-issues',
    getFirmwareFirmwareHashConfigIssuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/firmware/:firmware_hash/expired-certs',
    getFirmwareFirmwareHashExpiredCertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/firmware/:firmware_hash/private-keys',
    getFirmwareFirmwareHashPrivateKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/firmware/:firmware_hash/risk',
    getFirmwareFirmwareHashRiskHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/firmware/:firmware_hash/weak-certs',
    getFirmwareFirmwareHashWeakCertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/firmware/:firmware_hash/weak-keys',
    getFirmwareFirmwareHashWeakKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

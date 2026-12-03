import { Hono } from 'hono'
import {
  getScriptsHandler,
  getScriptsScriptHashHandler,
  getScriptsScriptHashJsonHandler,
  getScriptsScriptHashCborHandler,
  getScriptsScriptHashRedeemersHandler,
  getScriptsScriptHashUtxosHandler,
  getScriptsDatumDatumHashHandler,
  getScriptsDatumDatumHashCborHandler,
} from '../routes'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
    getScriptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/:script_hash',
    getScriptsScriptHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/:script_hash/json',
    getScriptsScriptHashJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/:script_hash/cbor',
    getScriptsScriptHashCborHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/:script_hash/redeemers',
    getScriptsScriptHashRedeemersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/:script_hash/utxos',
    getScriptsScriptHashUtxosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/datum/:datum_hash',
    getScriptsDatumDatumHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/datum/:datum_hash/cbor',
    getScriptsDatumDatumHashCborHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

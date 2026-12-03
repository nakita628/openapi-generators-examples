import { Hono } from 'hono'
import {
  getDevicePairingCapabilitiesHandler,
  postDevicePairingCredentialStatusHandler,
  postDevicePairingClaimHandler,
  postDevicePairingStatusHandler,
  postDevicePairingConsumeHandler,
} from '../routes'

export const devicePairingHandler = new Hono()
  .get(
    '/devicePairing/capabilities',
    getDevicePairingCapabilitiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devicePairing/credentialStatus',
    postDevicePairingCredentialStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devicePairing/claim',
    postDevicePairingClaimHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devicePairing/status',
    postDevicePairingStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devicePairing/consume',
    postDevicePairingConsumeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

import { Elysia, t } from 'elysia'
import {
  DevicePairingCapabilitiesSchema,
  DevicePairingClaimSchema,
  DevicePairingProofSchema,
  DevicePairingStateSchema,
} from '../../components/schemas'
import { DevicepairingModel } from './model'

export const devicepairing = new Elysia()
  .model({
    DevicePairingCapabilities: DevicePairingCapabilitiesSchema,
    DevicePairingClaim: DevicePairingClaimSchema,
    DevicePairingProof: DevicePairingProofSchema,
    DevicePairingState: DevicePairingStateSchema,
  })
  .get('/devicePairing/capabilities', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'DevicePairingCapabilities',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      409: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['External devices'],
      summary: 'Detect experimental external device pairing',
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      operationId: 'devicePairingCapabilities',
    },
  })
  .post('/devicePairing/credentialStatus', ({ body }) => { throw new Error('Not implemented') }, {
    body: DevicepairingModel.devicePairingCredentialStatusBody,
    response: {
      200: DevicepairingModel.devicePairingCredentialStatusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Device pairing'],
      summary: 'Prove whether a device credential remains authorized',
      description:
        'Experimental. Requires the exact PAT in a JSON body, trusted HTTPS and network ACL compliance. Available even when API or pairing is disabled. Known revoked credentials retain a hash-only proof record; unknown proofs receive a uniform 401. A generic 401 is never a local-vault wipe instruction.',
      operationId: 'devicePairingCredentialStatus',
    },
  })
  .post('/devicePairing/claim', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DevicePairingClaim',
    response: {
      200: 'DevicePairingState',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      409: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['External devices'],
      summary: 'Reserve an immutable external device claim',
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      operationId: 'devicePairingClaim',
    },
  })
  .post('/devicePairing/status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DevicePairingProof',
    response: {
      200: 'DevicePairingState',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      409: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['External devices'],
      summary: 'Poll a claim using its verifier',
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      operationId: 'devicePairingStatus',
    },
  })
  .post('/devicePairing/consume', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DevicePairingProof',
    response: {
      200: 'DevicePairingState',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      409: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['External devices'],
      summary: 'Receive the approved protected credential',
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      operationId: 'devicePairingConsume',
    },
  })

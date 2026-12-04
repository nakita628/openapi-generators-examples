import { Elysia } from 'elysia'
import { VersionModel } from './model'

export const version = new Elysia().get('/version', () => { throw new Error('Not implemented') }, {
  response: { 200: VersionModel.getVersionResponse200 },
  detail: {
    tags: ['metadata'],
    summary: 'Return Running Software Version.',
    description:
      'This endpoint returns the version of Ory Oathkeeper.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the version will never\nrefer to the cluster state, only to a single instance.',
    operationId: 'getVersion',
  },
})

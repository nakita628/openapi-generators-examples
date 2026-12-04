import { Elysia, t } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia()
  .get('/health/alive', () => { throw new Error('Not implemented') }, {
    response: { 200: HealthModel.isAliveResponse200, default: t.Void() },
    detail: {
      tags: ['metadata'],
      summary: 'Check HTTP Server Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
      operationId: 'isAlive',
    },
  })
  .get('/health/ready', () => { throw new Error('Not implemented') }, {
    response: {
      200: HealthModel.isReadyResponse200,
      503: HealthModel.isReadyResponse503,
      default: t.Void(),
    },
    detail: {
      tags: ['metadata'],
      summary: 'Check HTTP Server and Database Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Oathkeeper, the health status will never\nrefer to the cluster state, only to a single instance.',
      operationId: 'isReady',
    },
  })

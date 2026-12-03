import { Elysia } from 'elysia'
import { GenericErrorSchema, HealthStatusSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ GenericError: GenericErrorSchema, HealthStatus: HealthStatusSchema })
  .get('/health/alive', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthStatus', 500: 'GenericError' },
    detail: {
      tags: ['metadata'],
      summary: 'Check HTTP Server Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Hydra is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
      operationId: 'isAlive',
    },
  })
  .get('/health/ready', () => { throw new Error('Not implemented') }, {
    response: { 200: HealthModel.isReadyResponse200, 503: HealthModel.isReadyResponse503 },
    detail: {
      tags: ['metadata'],
      summary: 'Check HTTP Server and Database Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Hydra is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Hydra, the health status will never\nrefer to the cluster state, only to a single instance.',
      operationId: 'isReady',
    },
  })

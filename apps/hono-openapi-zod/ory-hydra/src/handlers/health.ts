import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { GenericErrorSchema, HealthStatusSchema } from '../components'

export const healthHandler = new Hono()
  .get(
    '/health/alive',
    describeRoute({
      description:
        'This endpoint returns a HTTP 200 status code when Ory Hydra is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
      operationId: 'isAlive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HealthStatusSchema) } },
          description: 'Ory Hydra is ready to accept connections.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'genericError',
        },
      },
      summary: 'Check HTTP Server Status',
      tags: ['metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/ready',
    describeRoute({
      description:
        'This endpoint returns a HTTP 200 status code when Ory Hydra is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Hydra, the health status will never\nrefer to the cluster state, only to a single instance.',
      operationId: 'isReady',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  status: z.string().meta({ description: 'Always "ok".' }).exactOptional(),
                }),
              ),
            },
          },
          description: 'Ory Hydra is ready to accept requests.',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z
                    .record(z.string(), z.string())
                    .meta({
                      description:
                        'Errors contains a list of errors that caused the not ready status.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Ory Kratos is not yet ready to accept requests.',
        },
      },
      summary: 'Check HTTP Server and Database Status',
      tags: ['metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )

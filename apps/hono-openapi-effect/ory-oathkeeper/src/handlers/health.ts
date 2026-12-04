import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const healthHandler = new Hono()
  .get(
    '/health/alive',
    describeRoute({
      description:
        'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
      operationId: 'isAlive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.String.annotate({ description: 'Always "ok".' }),
                  }),
                ),
              ),
            },
          },
          description: 'Ory Oathkeeper is ready to accept connections.',
        },
        default: {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unexpected error',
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
        'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Oathkeeper, the health status will never\nrefer to the cluster state, only to a single instance.',
      operationId: 'isReady',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.String.annotate({ description: 'Always "ok".' }),
                  }),
                ),
              ),
            },
          },
          description: 'Ory Oathkeeper is ready to accept requests.',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Record(Schema.String, Schema.String).annotate({
                      description:
                        'Errors contains a list of errors that caused the not ready status.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Ory Kratos is not yet ready to accept requests.',
        },
        default: {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Check HTTP Server and Database Status',
      tags: ['metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )

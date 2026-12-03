import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const healthHandler = new Hono()
  .get(
    '/health/ready',
    describeRoute({
      description:
        'Gets the combined health status of the service and all functionalities and dependencies.',
      operationId: 'getHealthReady',
      responses: {
        '204': { content: {}, description: 'All functionalities are operating nominally' },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description:
                      'At least one functionality of the system is not operating nominally',
                  }),
                ),
              ),
            },
          },
          description: 'At least one functionality of the system is not operating nominally',
        },
      },
      summary: 'Check Service Readiness',
      tags: ['Service Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/vendors',
    describeRoute({
      description: 'List the supported vendors and their current status.',
      operationId: 'getHealthVendors',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      displayName: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Displayable name of the Vendor',
                          jsonSchemaExamples: ['Tesla'],
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE']).annotate({
                          description: 'Ready-state of the Vendor',
                          jsonSchemaExamples: ['READY'],
                        }),
                      ),
                      vendor: Schema.optionalKey(Paths1me1vendors1VendorDeleteParameters0Schema),
                    }).annotate({ description: 'Vendor status and metadata' }),
                  ).annotate({
                    jsonSchemaExamples: [
                      [
                        { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
                        { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
                        { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Successful',
        },
      },
      summary: 'Check Available Vendors',
      tags: ['Service Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .string()
                  .meta({
                    description:
                      'At least one functionality of the system is not operating nominally',
                  }),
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
                z
                  .array(
                    z
                      .object({
                        displayName: z
                          .string()
                          .meta({
                            description: 'Displayable name of the Vendor',
                            examples: ['Tesla'],
                          })
                          .exactOptional(),
                        status: z
                          .enum(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE'])
                          .meta({ description: 'Ready-state of the Vendor', examples: ['READY'] })
                          .exactOptional(),
                        vendor: Paths1me1vendors1VendorDeleteParameters0Schema.exactOptional(),
                      })
                      .meta({ description: 'Vendor status and metadata' }),
                  )
                  .meta({
                    examples: [
                      [
                        { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
                        { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
                        { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
                      ],
                    ],
                  }),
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

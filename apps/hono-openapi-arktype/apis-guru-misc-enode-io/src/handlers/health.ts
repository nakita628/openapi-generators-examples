import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
                type('string').describe(
                  'At least one functionality of the system is not operating nominally',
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
                type(
                  type({
                    'displayName?': type('string').describe('Displayable name of the Vendor'),
                    'status?': type("'READY' | 'ELEVATED_ERROR_RATE' | 'OUTAGE'").describe(
                      'Ready-state of the Vendor',
                    ),
                    'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
                  }).describe('Vendor status and metadata'),
                ).array(),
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

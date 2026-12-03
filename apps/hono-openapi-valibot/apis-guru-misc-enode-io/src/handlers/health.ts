import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.string(),
                  v.description(
                    'At least one functionality of the system is not operating nominally',
                  ),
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
                v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          displayName: v.pipe(
                            v.string(),
                            v.description('Displayable name of the Vendor'),
                            v.metadata({ examples: ['Tesla'] }),
                          ),
                          status: v.pipe(
                            v.picklist(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE']),
                            v.description('Ready-state of the Vendor'),
                            v.metadata({ examples: ['READY'] }),
                          ),
                          vendor: Paths1me1vendors1VendorDeleteParameters0Schema,
                        }),
                      ),
                      v.description('Vendor status and metadata'),
                    ),
                  ),
                  v.metadata({
                    examples: [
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

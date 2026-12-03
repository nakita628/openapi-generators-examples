import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const serviceDependenciesHandler = new Hono()
  .post(
    '/service_dependencies/associate',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the dependent service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the supporting service.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of all service dependencies to be created.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/business_services/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_dependencies/disassociate',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the dependent service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the supporting service.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of all service dependencies to be deleted.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/technical_services/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

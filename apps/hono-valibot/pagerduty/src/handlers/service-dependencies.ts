import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const serviceDependenciesHandler = new Hono()
  .post(
    '/service_dependencies/associate',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the dependent service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the supporting service.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of all service dependencies to be created.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/business_services/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_dependencies/disassociate',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the dependent service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the supporting service.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of all service dependencies to be deleted.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/technical_services/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

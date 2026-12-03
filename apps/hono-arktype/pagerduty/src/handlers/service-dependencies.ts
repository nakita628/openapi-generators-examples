import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const serviceDependenciesHandler = new Hono()
  .post(
    '/service_dependencies/associate',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the dependent service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the supporting service.',
            ),
          }),
        )
          .array()
          .describe('List of all service dependencies to be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/business_services/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_dependencies/disassociate',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the dependent service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the supporting service.',
            ),
          }),
        )
          .array()
          .describe('List of all service dependencies to be deleted.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/technical_services/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )

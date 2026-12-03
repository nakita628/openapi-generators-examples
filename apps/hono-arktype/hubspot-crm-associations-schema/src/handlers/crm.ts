import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema,
  BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema,
  BatchInputPublicAssociationSpecSchema,
  PublicAssociationDefinitionCreateRequestSchema,
  PublicAssociationDefinitionUpdateRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get('/crm/associations/2026-09/definitions/configurations/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/create',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/purge',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicAssociationSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/update',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', PublicAssociationDefinitionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', PublicAssociationDefinitionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels/:associationTypeId',
    sValidator(
      'param',
      type({
        associationTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        fromObjectType: 'string',
        toObjectType: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BoundariesQuerySchema,
  BoundaryUploadSchema,
  ExportSchema,
  UploadSchema,
  UploadStatusQuerySchema,
} from '../components'

export const v4Handler = new Hono()
  .post('/v4/boundaries', sValidator('json', BoundaryUploadSchema), (c) => { throw new Error('Not implemented') })
  .post('/v4/boundaries/query', sValidator('json', BoundariesQuerySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/boundaries/:boundaryId',
    sValidator('param', type({ boundaryId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v4/exports', sValidator('json', ExportSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/exports/:exportId/contents',
    sValidator('param', type({ exportId: 'string.uuid' })),
    sValidator('header', type({ accept: 'string', range: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/exports/:exportId/status',
    sValidator('param', type({ exportId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/farmOrganizations/:farmOrganizationType/:farmOrganizationId',
    sValidator(
      'param',
      type({ farmOrganizationType: "'farm'", farmOrganizationId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields',
    sValidator('query', type({ 'fieldName?': 'string' })),
    sValidator(
      'header',
      type({
        'x-next-token?': 'string',
        'x-limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields/all',
    sValidator('query', type({ 'fieldName?': 'string' })),
    sValidator(
      'header',
      type({
        'x-next-token?': 'string',
        'x-limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/fields/:fieldId', sValidator('param', type({ fieldId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/layers/asApplied',
    sValidator(
      'query',
      type({
        'resourceOwnerId?': 'string.uuid',
        'occurredAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'occurredBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        accept: 'string',
        'x-next-token?': 'string',
        'x-limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asApplied/:activityId/contents',
    sValidator('param', type({ activityId: 'string.uuid' })),
    sValidator('header', type({ accept: 'string', range: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asHarvested',
    sValidator(
      'query',
      type({
        'resourceOwnerId?': 'string.uuid',
        'occurredAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'occurredBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        accept: 'string',
        'x-next-token?': 'string',
        'x-limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asHarvested/:activityId/contents',
    sValidator('param', type({ activityId: 'string.uuid' })),
    sValidator('header', type({ accept: 'string', range: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asPlanted',
    sValidator(
      'query',
      type({
        'resourceOwnerId?': 'string.uuid',
        'occurredAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'occurredBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        accept: 'string',
        'x-next-token?': 'string',
        'x-limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asPlanted/:activityId/contents',
    sValidator('param', type({ activityId: 'string.uuid' })),
    sValidator('header', type({ accept: 'string', range: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations',
    sValidator(
      'query',
      type({
        'occurredAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'occurredBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-next-token?': 'string',
        'x-limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId',
    sValidator('param', type({ scoutingObservationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments',
    sValidator('param', type({ scoutingObservationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        'x-next-token?': 'string',
        'x-limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments/:attachmentId/contents',
    sValidator(
      'param',
      type({ scoutingObservationId: 'string.uuid', attachmentId: 'string.uuid' }),
    ),
    sValidator('header', type({ accept: 'string', range: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/operations/all', sValidator('query', type({ 'resourceOwnerId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/resourceOwners/:resourceOwnerId',
    sValidator('param', type({ resourceOwnerId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/uploads',
    sValidator('header', type({ 'x-recipient-email?': 'string' })),
    sValidator('json', UploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v4/uploads/status/query', sValidator('json', UploadStatusQuerySchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v4/uploads/:uploadId',
    sValidator('param', type({ uploadId: 'string.uuid' })),
    sValidator('header', type({ 'content-range': 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/uploads/:uploadId/status',
    sValidator('param', type({ uploadId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )

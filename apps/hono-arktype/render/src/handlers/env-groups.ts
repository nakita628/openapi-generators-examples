import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddUpdateEnvVarInputSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupPATCHInputSchema,
} from '../components'

export const envGroupsHandler = new Hono()
  .get(
    '/env-groups',
    sValidator(
      'query',
      type({
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'environmentId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/env-groups', sValidator('json', EnvGroupPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/env-groups/:envGroupId', sValidator('param', type({ envGroupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/env-groups/:envGroupId', sValidator('param', type({ envGroupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/env-groups/:envGroupId',
    sValidator('param', type({ envGroupId: 'string' })),
    sValidator('json', EnvGroupPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/env-groups/:envGroupId/services/:serviceId',
    sValidator('param', type({ envGroupId: 'string', serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/services/:serviceId',
    sValidator('param', type({ envGroupId: 'string', serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    sValidator('param', type({ envGroupId: 'string', envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    sValidator('param', type({ envGroupId: 'string', envVarKey: 'string' })),
    sValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    sValidator('param', type({ envGroupId: 'string', envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    sValidator('param', type({ envGroupId: 'string', envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    sValidator('param', type({ envGroupId: 'string', envVarKey: 'string' })),
    sValidator('json', type({ 'content?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    sValidator('param', type({ envGroupId: 'string', envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WebhookSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/events',
    sValidator(
      'query',
      type({
        'received_before?': 'string',
        'received_after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 100'),
        'name?': 'string',
        'cursor?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID',
    sValidator('param', type({ internalID: 'string' })),
    sValidator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID/runs',
    sValidator('param', type({ internalID: 'string' })),
    sValidator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID',
    sValidator('param', type({ runID: 'string' })),
    sValidator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/runs/:runID',
    sValidator('param', type({ runID: 'string' })),
    sValidator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID/jobs',
    sValidator('param', type({ runID: 'string' })),
    sValidator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signals',
    sValidator('header', type({ 'x-inngest-env?': 'string' })),
    sValidator(
      'json',
      type({
        'signal?': type('string').describe(
          'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
        ),
        'data?': type('string').describe('The data to be sent to the waiting function run.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/cancellations', sValidator('header', type({ 'x-inngest-env?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/cancellations',
    sValidator('header', type({ 'x-inngest-env?': 'string' })),
    sValidator(
      'json',
      type({
        app_id: type('string').describe(
          'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
        ),
        function_id: type('string').describe('The function ID specified in the SDK'),
        started_before: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'if?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cancellations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/v1/webhooks', sValidator('json', CreateOrUpdateWebhookRequestBody), (c) => { throw new Error('Not implemented') })
  .get('/v1/webhooks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/webhooks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/webhooks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })

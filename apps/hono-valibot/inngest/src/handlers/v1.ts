import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WebhookSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/events',
    sValidator(
      'query',
      v.object({
        received_before: v.optional(v.string()),
        received_after: v.optional(v.string(), '1H ago, as an RFC3339 timestamp'),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        name: v.optional(v.string()),
        cursor: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID',
    sValidator('param', v.object({ internalID: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID/runs',
    sValidator('param', v.object({ internalID: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID',
    sValidator('param', v.object({ runID: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/runs/:runID',
    sValidator('param', v.object({ runID: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID/jobs',
    sValidator('param', v.object({ runID: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signals',
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.object({
          signal: v.pipe(
            v.string(),
            v.description(
              'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
            ),
          ),
          data: v.pipe(
            v.string(),
            v.description('The data to be sent to the waiting function run.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cancellations',
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cancellations',
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    sValidator(
      'json',
      v.object({
        app_id: v.pipe(
          v.string(),
          v.description(
            'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
          ),
        ),
        function_id: v.pipe(v.string(), v.description('The function ID specified in the SDK')),
        started_before: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        started_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        if: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cancellations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/webhooks',
    sValidator(
      'json',
      v.lazy(() => CreateOrUpdateWebhookRequestBody),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/webhooks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/webhooks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })

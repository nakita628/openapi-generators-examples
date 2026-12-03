import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WebhookSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/events',
    sValidator(
      'query',
      z.object({
        received_before: z.string().exactOptional(),
        received_after: z.string().default('1H ago, as an RFC3339 timestamp').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID',
    sValidator('param', z.object({ internalID: z.string() })),
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID/runs',
    sValidator('param', z.object({ internalID: z.string() })),
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID',
    sValidator('param', z.object({ runID: z.string() })),
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/runs/:runID',
    sValidator('param', z.object({ runID: z.string() })),
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID/jobs',
    sValidator('param', z.object({ runID: z.string() })),
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signals',
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        signal: z
          .string()
          .meta({
            description:
              'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The data to be sent to the waiting function run.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cancellations',
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cancellations',
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        app_id: z
          .string()
          .meta({
            description:
              'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
          }),
        function_id: z.string().meta({ description: 'The function ID specified in the SDK' }),
        started_before: z.iso.datetime({ offset: true }),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        if: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cancellations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/webhooks',
    sValidator(
      'json',
      z.lazy(() => CreateOrUpdateWebhookRequestBody),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/webhooks/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/webhooks/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })

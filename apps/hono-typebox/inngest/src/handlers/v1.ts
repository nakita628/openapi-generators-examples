import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WebhookSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/events',
    tbValidator(
      'query',
      Type.Object({
        received_before: Type.Optional(Type.String()),
        received_after: Type.Optional(Type.String({ default: '1H ago, as an RFC3339 timestamp' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID',
    tbValidator('param', Type.Object({ internalID: Type.String() })),
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID/runs',
    tbValidator('param', Type.Object({ internalID: Type.String() })),
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID',
    tbValidator('param', Type.Object({ runID: Type.String() })),
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/runs/:runID',
    tbValidator('param', Type.Object({ runID: Type.String() })),
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID/jobs',
    tbValidator('param', Type.Object({ runID: Type.String() })),
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signals',
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        signal: Type.Optional(
          Type.String({
            description:
              'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
          }),
        ),
        data: Type.Optional(
          Type.String({ description: 'The data to be sent to the waiting function run.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cancellations',
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cancellations',
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        app_id: Type.String({
          description:
            'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
        }),
        function_id: Type.String({ description: 'The function ID specified in the SDK' }),
        started_before: Type.String({ format: 'date-time' }),
        started_after: Type.Optional(Type.String({ format: 'date-time' })),
        if: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cancellations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/v1/webhooks', tbValidator('json', CreateOrUpdateWebhookRequestBody), (c) => { throw new Error('Not implemented') })
  .get('/v1/webhooks/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/webhooks/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })

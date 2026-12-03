import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WebhookTriggersSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        endpointUrl: Type.String({
          format: 'uri',
          description: 'The endpoint is where the webhook request will be sent.',
          examples: ['https://example.com/webhook'],
        }),
        resource: Type.Optional(
          Type.String({
            description: 'Resource identifier for the top folder this webhook is associated with',
            examples: ['/uploads-folder'],
          }),
        ),
        responseVersion: Type.Optional(
          Type.Union([Type.Literal('v1'), Type.Literal('v2')], {
            description:
              'What version of webhook request should be sent to the endpoint URL when messages are sent',
            examples: ['v2'],
          }),
        ),
        triggers: Type.Optional(WebhookTriggersSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/regenerate-token/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/resend/:activityId',
    tbValidator('param', Type.Object({ activityId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          endpointUrl: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'New endpoint URL to use for the webhook configuration',
              examples: ['https://example.com/new-endpoint'],
            }),
          ),
          resource: Type.Optional(
            Type.String({
              description: 'Resource identifier of the top folder watched by this webhook.',
              examples: ['/newfolder'],
            }),
          ),
          responseVersion: Type.Optional(
            Type.Union([Type.Literal('v2'), Type.Literal('v1')], {
              description: 'Version of the webhooks message to send to the endpoint',
              examples: ['v1'],
            }),
          ),
          triggers: Type.Optional(WebhookTriggersSchema),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

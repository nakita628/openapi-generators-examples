import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WebhookTriggersSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [100] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.object({
        endpointUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The endpoint is where the webhook request will be sent.'),
          v.metadata({ examples: ['https://example.com/webhook'] }),
        ),
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description('Resource identifier for the top folder this webhook is associated with'),
            v.metadata({ examples: ['/uploads-folder'] }),
          ),
        ),
        responseVersion: v.optional(
          v.pipe(
            v.picklist(['v1', 'v2']),
            v.description(
              'What version of webhook request should be sent to the endpoint URL when messages are sent',
            ),
            v.metadata({ examples: ['v2'] }),
          ),
        ),
        triggers: v.optional(WebhookTriggersSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/regenerate-token/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/resend/:activityId',
    sValidator('param', v.object({ activityId: v.string() })),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            endpointUrl: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('New endpoint URL to use for the webhook configuration'),
              v.metadata({ examples: ['https://example.com/new-endpoint'] }),
            ),
            resource: v.pipe(
              v.string(),
              v.description('Resource identifier of the top folder watched by this webhook.'),
              v.metadata({ examples: ['/newfolder'] }),
            ),
            responseVersion: v.pipe(
              v.picklist(['v2', 'v1']),
              v.description('Version of the webhooks message to send to the endpoint'),
              v.metadata({ examples: ['v1'] }),
            ),
            triggers: WebhookTriggersSchema,
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

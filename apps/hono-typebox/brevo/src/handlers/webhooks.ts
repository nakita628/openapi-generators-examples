import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union(
            [Type.Literal('marketing'), Type.Literal('transactional'), Type.Literal('inbound')],
            { default: 'transactional' },
          ),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    tbValidator(
      'json',
      Type.Object({
        auth: Type.Optional(
          Type.Object(
            {
              token: Type.Optional(
                Type.String({
                  description: 'Webhook authentication token',
                  examples: ['test-auth-token1234'],
                }),
              ),
              type: Type.Optional(
                Type.String({ description: 'Type of authentication', examples: ['bearer'] }),
              ),
            },
            { description: 'Add authentication on webhook url' },
          ),
        ),
        batched: Type.Optional(
          Type.Boolean({ description: 'To send batched webhooks', examples: [true] }),
        ),
        channel: Type.Optional(
          Type.Union([Type.Literal('email'), Type.Literal('sms')], {
            description: 'Channel of the webhook',
            examples: ['email'],
            default: 'email',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'Description of the webhook',
            examples: ['Webhook triggered on unsubscription'],
          }),
        ),
        domain: Type.Optional(
          Type.String({
            description: 'Inbound domain of webhook, required in case of event type\n`inbound`',
            examples: ['example.com'],
          }),
        ),
        events: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('sent'),
                Type.Literal('hardBounce'),
                Type.Literal('softBounce'),
                Type.Literal('blocked'),
                Type.Literal('spam'),
                Type.Literal('delivered'),
                Type.Literal('request'),
                Type.Literal('click'),
                Type.Literal('invalid'),
                Type.Literal('deferred'),
                Type.Literal('opened'),
                Type.Literal('uniqueOpened'),
                Type.Literal('unsubscribed'),
                Type.Literal('listAddition'),
                Type.Literal('contactUpdated'),
                Type.Literal('contactDeleted'),
                Type.Literal('inboundEmailProcessed'),
                Type.Literal('reply'),
              ],
              { examples: ['unsubscribed'] },
            ),
            {
              description:
                'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
            },
          ),
        ),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              key: Type.Optional(
                Type.String({ description: 'Header key name', examples: ['cf-secret'] }),
              ),
              value: Type.Optional(
                Type.String({ description: 'Header value', examples: ['test-header-value'] }),
              ),
            }),
            { description: 'Custom headers to be send with webhooks' },
          ),
        ),
        type: Type.Optional(
          Type.Union(
            [Type.Literal('transactional'), Type.Literal('marketing'), Type.Literal('inbound')],
            {
              description: 'Type of the webhook',
              examples: ['marketing'],
              default: 'transactional',
            },
          ),
        ),
        url: Type.String({
          description: 'URL of the webhook',
          examples: ['http://requestb.in/173lyyx1'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/export',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          days: Type.Optional(
            Type.Integer({
              description:
                "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
              examples: [7],
            }),
          ),
          email: Type.Optional(
            Type.String({
              description: 'Filter the history for a specific email',
              examples: ['example@brevo.com'],
            }),
          ),
          endDate: Type.Optional(
            Type.String({
              description:
                'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
              examples: ['2023-02-17'],
            }),
          ),
          event: Type.Union(
            [
              Type.Literal('invalid_parameter'),
              Type.Literal('missing_parameter'),
              Type.Literal('hardBounce'),
              Type.Literal('softBounce'),
              Type.Literal('delivered'),
              Type.Literal('spam'),
              Type.Literal('request'),
              Type.Literal('opened'),
              Type.Literal('click'),
              Type.Literal('invalid'),
              Type.Literal('deferred'),
              Type.Literal('blocked'),
              Type.Literal('unsubscribed'),
              Type.Literal('error'),
              Type.Literal('uniqueOpened'),
              Type.Literal('loadedByProxy'),
              Type.Literal('allEvents'),
            ],
            { description: 'Filter the history for a specific event type', examples: ['request'] },
          ),
          messageId: Type.Optional(
            Type.String({
              description:
                'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
              examples: ['<23befbae-1505-47a8-bd27-e30ef739f32c@fr.sib>'],
            }),
          ),
          notifyURL: Type.String({
            description: 'Webhook URL to receive CSV file link',
            examples: ['https://brevo.com'],
          }),
          sort: Type.Optional(
            Type.String({
              description: 'Sorting order of records (asc or desc)',
              examples: ['desc'],
            }),
          ),
          startDate: Type.Optional(
            Type.String({
              description:
                'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
              examples: ['2023-02-13'],
            }),
          ),
          type: Type.Union([Type.Literal('transactional'), Type.Literal('marketing')], {
            description: 'Filter the history based on webhook type',
            examples: ['transactional'],
          }),
          webhookId: Type.Optional(
            Type.Integer({
              description: 'Filter the history for a specific webhook id',
              examples: [2345],
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Codec(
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
      'json',
      Type.Object({
        auth: Type.Optional(
          Type.Object(
            {
              token: Type.Optional(
                Type.String({
                  description: 'Webhook authentication token',
                  examples: ['test-auth-token1234'],
                }),
              ),
              type: Type.Optional(
                Type.String({ description: 'Type of authentication', examples: ['bearer'] }),
              ),
            },
            { description: 'Add authentication on webhook url' },
          ),
        ),
        batched: Type.Optional(
          Type.Boolean({ description: 'To send batched webhooks', examples: [true] }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'Description of the webhook',
            examples: ['Webhook triggered on contact hardbounce'],
          }),
        ),
        domain: Type.Optional(
          Type.String({
            description: 'Inbound domain of webhook, used in case of event type `inbound`',
            examples: ['example.com'],
          }),
        ),
        events: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('sent'),
                Type.Literal('hardBounce'),
                Type.Literal('softBounce'),
                Type.Literal('blocked'),
                Type.Literal('spam'),
                Type.Literal('delivered'),
                Type.Literal('request'),
                Type.Literal('click'),
                Type.Literal('invalid'),
                Type.Literal('deferred'),
                Type.Literal('opened'),
                Type.Literal('uniqueOpened'),
                Type.Literal('unsubscribed'),
                Type.Literal('listAddition'),
                Type.Literal('contactUpdated'),
                Type.Literal('contactDeleted'),
                Type.Literal('inboundEmailProcessed'),
                Type.Literal('reply'),
              ],
              { examples: ['hardBounce'] },
            ),
            {
              description:
                '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
            },
          ),
        ),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              key: Type.Optional(
                Type.String({ description: 'Header key name', examples: ['cf-secret'] }),
              ),
              value: Type.Optional(
                Type.String({ description: 'Header value', examples: ['test-header-value'] }),
              ),
            }),
            { description: 'Custom headers to be send with webhooks' },
          ),
        ),
        url: Type.Optional(
          Type.String({
            description: 'URL of the webhook',
            examples: ['http://requestb.in/173lyyx1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )

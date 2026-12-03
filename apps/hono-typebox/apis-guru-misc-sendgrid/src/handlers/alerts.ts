import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'on-behalf-of': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          email_to: Type.Union([
            Type.String({
              format: 'email',
              description:
                'The email address the alert will be sent to.\nExample: test@example.com',
            }),
            Type.Null(),
          ]),
          frequency: Type.Optional(
            Type.String({
              description:
                'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
            }),
          ),
          percentage: Type.Optional(
            Type.Integer({
              description:
                'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
            }),
          ),
          type: Type.Union([Type.Literal('stats_notification'), Type.Literal('usage_limit')], {
            description:
              'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
          }),
        },
        {
          examples: [
            { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alert_id',
    tbValidator(
      'param',
      Type.Object({
        alert_id: Codec(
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
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alerts/:alert_id',
    tbValidator(
      'param',
      Type.Object({
        alert_id: Codec(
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
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/alerts/:alert_id',
    tbValidator(
      'param',
      Type.Object({
        alert_id: Codec(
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
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          email_to: Type.Optional(
            Type.String({
              description:
                'The new email address you want your alert to be sent to.\nExample: test@example.com',
            }),
          ),
          frequency: Type.Optional(
            Type.String({
              description:
                'The new frequency at which to send the stats_notification alert.\nExample: monthly',
            }),
          ),
          percentage: Type.Optional(
            Type.Integer({
              description:
                'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
            }),
          ),
        },
        { examples: [{ email_to: 'example@example.com' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

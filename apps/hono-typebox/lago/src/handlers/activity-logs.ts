import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const activityLogsHandler = new Hono()
  .get(
    '/activity_logs',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        from_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
        to_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
        'activity_types[]': Type.Optional(
          Type.Array(Type.String(), {
            examples: [['billable_metric.created', 'billable_metric.updated']],
          }),
        ),
        'activity_sources[]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('api'), Type.Literal('front'), Type.Literal('system')]),
            { examples: [['api', 'front']] },
          ),
        ),
        'user_emails[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['dinesh@piedpiper.example']] }),
        ),
        external_customer_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        external_subscription_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        'resource_ids[]': Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            examples: [
              ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba', '1a901a90-1a90-1a90-1a90-1a901a901a90'],
            ],
          }),
        ),
        'resource_types[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['BillableMetric', 'Invoice']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/activity_logs/:activity_id',
    tbValidator(
      'param',
      Type.Object({
        activity_id: Type.String({
          format: 'uuid',
          examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

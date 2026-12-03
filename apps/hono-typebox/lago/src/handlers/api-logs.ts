import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiLogsHandler = new Hono()
  .get(
    '/api_logs',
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
        'http_methods[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('post'),
              Type.Literal('put'),
              Type.Literal('patch'),
              Type.Literal('delete'),
            ]),
            { examples: [['post', 'put']] },
          ),
        ),
        'http_statuses[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 100,
                    () => 'must be >= 100',
                  ),
                  (value) => Number(value) <= 599,
                  () => 'must be <= 599',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
            { examples: [['failed', 'succeeded', 404]] },
          ),
        ),
        api_version: Type.Optional(Type.String({ examples: ['v1'] })),
        'request_paths[]': Type.Optional(
          Type.Array(Type.String(), {
            examples: [['/api/v1/billable_metrics', '*billable_metrics*']],
          }),
        ),
        'clients[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['Lago Ruby v1.26.0']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_logs/:request_id',
    tbValidator(
      'param',
      Type.Object({
        request_id: Type.String({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

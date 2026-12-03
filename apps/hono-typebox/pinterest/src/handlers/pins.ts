import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreativeTypeSchema,
  MultiPinsAnalyticsMetricTypesItemSchema,
  PinCreateSchema,
  PinFilterSchema,
  PinTypeSchema,
  PinUpdateSchema,
  PinsSaveRequestCreateSchema,
  PinterestLibIntegerFormatTypeSchema,
  ProductTagsBulkAddRequestSchema,
  ProductTagsBulkDeleteRequestSchema,
  QuerypinanalyticsmetrictypesItemsSchema,
} from '../components'

export const pinsHandler = new Hono()
  .get(
    '/pins',
    tbValidator(
      'query',
      Type.Object({
        pin_filter: Type.Optional(PinFilterSchema),
        pin_metrics: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_protected_pins: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pin_type: Type.Optional(PinTypeSchema),
        creative_types: Type.Optional(Type.Array(CreativeTypeSchema)),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        domain: Type.Optional(Type.String()),
        domains: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 100 })),
        include_product_tag_obj: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', PinCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/analytics',
    tbValidator(
      'query',
      Type.Object({
        pin_ids: Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 100 }),
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        app_types: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('MOBILE'),
              Type.Literal('TABLET'),
              Type.Literal('WEB'),
            ],
            { default: 'ALL' },
          ),
        ),
        metric_types: Type.Array(MultiPinsAnalyticsMetricTypesItemSchema),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id',
    tbValidator('param', Type.Object({ pin_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        pin_metrics: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pins/:pin_id',
    tbValidator('param', Type.Object({ pin_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pins/:pin_id',
    tbValidator('param', Type.Object({ pin_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', PinUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id/analytics',
    tbValidator('param', Type.Object({ pin_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        app_types: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('MOBILE'),
              Type.Literal('TABLET'),
              Type.Literal('WEB'),
            ],
            { default: 'ALL' },
          ),
        ),
        metric_types: Type.Array(QuerypinanalyticsmetrictypesItemsSchema),
        split_field: Type.Optional(
          Type.Union([Type.Literal('NO_SPLIT'), Type.Literal('APP_TYPE')], { default: 'NO_SPLIT' }),
        ),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id/product_tags',
    tbValidator('param', Type.Object({ pin_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/product_tags',
    tbValidator('param', Type.Object({ pin_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', ProductTagsBulkAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/product_tags/bulk-delete',
    tbValidator('param', Type.Object({ pin_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', ProductTagsBulkDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/save',
    tbValidator('param', Type.Object({ pin_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', PinsSaveRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )

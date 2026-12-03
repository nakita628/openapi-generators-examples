import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WithCompanyIdSchema, PeriodicSaleRequestBaseSchema } from '../components'

export const periodicSalesHandler = new Hono()
  .get(
    '/periodic_sales',
    tbValidator(
      'query',
      Type.Object({
        company_id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
            (value) => BigInt(value) <= 9223372036854775808n,
            () => 'must be <= 9223372036854775808',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
        canceled: Type.Optional(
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
        start_recurrence_period: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-01-01'] }),
        ),
        end_recurrence_period: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-12-31'] }),
        ),
        start_recorded_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['0'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end_recorded_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['12'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_total_schedule_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['0'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end_total_schedule_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['12'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_next_sales_on: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-01-01'] }),
        ),
        end_next_sales_on: Type.Optional(Type.String({ format: 'date', examples: ['2024-12-31'] })),
        start_last_revenue_recognition_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-01-01'] }),
        ),
        end_last_revenue_recognition_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-12-31'] }),
        ),
        'customer_ids[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: ['12345'], pattern: '^-?\\d+$' }),
                    (value) => BigInt(value) <= 9223372036854775807n,
                    () => 'must be <= 9223372036854775807',
                  ),
                  (value) => BigInt(value) >= 1n,
                  () => 'must be >= 1',
                ),
                (value) => BigInt(value) <= 9223372036854775808n,
                () => 'must be <= 9223372036854775808',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        ),
        'charge_employee_ids[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: ['1001'], pattern: '^-?\\d+$' }),
                    (value) => BigInt(value) <= 9223372036854775807n,
                    () => 'must be <= 9223372036854775807',
                  ),
                  (value) => BigInt(value) >= 1n,
                  () => 'must be >= 1',
                ),
                (value) => BigInt(value) <= 9223372036854775808n,
                () => 'must be <= 9223372036854775808',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        ),
        'charge_member_ids[]': Type.Optional(
          Type.Array(
            Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        'reporting_section_ids[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: ['67890'], pattern: '^-?\\d+$' }),
                    (value) => BigInt(value) <= 9223372036854775807n,
                    () => 'must be <= 9223372036854775807',
                  ),
                  (value) => BigInt(value) >= 1n,
                  () => 'must be >= 1',
                ),
                (value) => BigInt(value) <= 9223372036854775808n,
                () => 'must be <= 9223372036854775808',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        ),
        'business_ids[]': Type.Optional(
          Type.Array(
            Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        periodic_sales_no: Type.Optional(Type.String({ examples: ['PS-2024-0001'] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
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
    '/periodic_sales',
    tbValidator(
      'json',
      Type.Intersect([
        WithCompanyIdSchema,
        Type.Object(
          {
            customer_id: Type.Unknown(),
            recurrence_rule: Type.Unknown(),
            billing_partner_id: Type.Unknown(),
            billing_creating_method_type: Type.Unknown(),
            collecting_partner_id: Type.Unknown(),
            collection_method_type: Type.Unknown(),
            lines: Type.Unknown(),
          },
          { additionalProperties: false },
        ),
        PeriodicSaleRequestBaseSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/periodic_sales/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        company_id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
            (value) => BigInt(value) <= 9223372036854775808n,
            () => 'must be <= 9223372036854775808',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/periodic_sales/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        WithCompanyIdSchema,
        PeriodicSaleRequestBaseSchema,
        Type.Object(
          {
            invoice_template_id: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 9223372036854776000,
                description: '請求書テンプレートID',
                examples: [10002],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/periodic_sales/:id/sales_entries',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        company_id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
            (value) => BigInt(value) <= 9223372036854775808n,
            () => 'must be <= 9223372036854775808',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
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
    '/periodic_sales/:id/cancellation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )

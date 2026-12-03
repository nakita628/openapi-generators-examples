import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  WithCompanyIdSchema,
  QuotationRequestBaseSchema,
  QuotationStatusChangeRequestSchema,
} from '../components'

export const quotationsHandler = new Hono()
  .get(
    '/quotations',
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
        start_registered_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-01-01'] }),
        ),
        end_registered_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-05-01'] }),
        ),
        start_last_updated_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-01-01'] }),
        ),
        end_last_updated_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-05-01'] }),
        ),
        start_quotation_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-01-01'] }),
        ),
        end_quotation_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-05-01'] }),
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
        'business_ids[]': Type.Optional(
          Type.Array(
            Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        quotation_no: Type.Optional(Type.String({ examples: ['Q-2024-0001'] })),
        start_gross_profit_amount_excluding_tax: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    examples: ['10000'],
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -999999999999,
                () => 'must be >= -999999999999',
              ),
              (value) => Number(value) <= 999999999999,
              () => 'must be <= 999999999999',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end_gross_profit_amount_excluding_tax: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    examples: ['500000'],
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -999999999999,
                () => 'must be >= -999999999999',
              ),
              (value) => Number(value) <= 999999999999,
              () => 'must be <= 999999999999',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_gross_profit_rate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    examples: ['10'],
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -99999.999,
                () => 'must be >= -99999.999',
              ),
              (value) => Number(value) <= 99999.999,
              () => 'must be <= 99999.999',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end_gross_profit_rate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    examples: ['50'],
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -99999.999,
                () => 'must be >= -99999.999',
              ),
              (value) => Number(value) <= 99999.999,
              () => 'must be <= 99999.999',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        quotation_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('unanswered'),
              Type.Literal('order_received'),
              Type.Literal('order_lost'),
            ],
            { examples: ['unanswered'] },
          ),
        ),
        billing_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('not_billed'),
              Type.Literal('partially_billed'),
              Type.Literal('billed'),
              Type.Literal('none'),
            ],
            { examples: ['not_billed'] },
          ),
        ),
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
    '/quotations',
    tbValidator(
      'json',
      Type.Intersect([
        WithCompanyIdSchema,
        Type.Object(
          { quotation_date: Type.Unknown(), customer_id: Type.Unknown(), lines: Type.Unknown() },
          { additionalProperties: false },
        ),
        QuotationRequestBaseSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotations/:id',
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
    '/quotations/:id',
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
        QuotationRequestBaseSchema,
        Type.Object(
          {
            branch_no: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: -2147483648,
                  maximum: 2147483647,
                  description: '枝番',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotations/:id/quotation_status',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator('json', QuotationStatusChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotations/:id/cancellation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )

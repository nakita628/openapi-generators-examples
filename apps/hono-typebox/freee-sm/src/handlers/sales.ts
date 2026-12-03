import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  WithCompanyIdSchema,
  BillingCreatingMethodTypeSchema,
  SaleRequestBaseSchema,
  SaleCollectionStatusChangeRequestSchema,
} from '../components'

export const salesHandler = new Hono()
  .get(
    '/sales',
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
          Type.String({ format: 'date', examples: ['2024-01-01'] }),
        ),
        end_registered_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-12-31'] }),
        ),
        start_last_updated_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-01-01'] }),
        ),
        end_last_updated_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-12-31'] }),
        ),
        start_revenue_recognition_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-01-01'] }),
        ),
        end_revenue_recognition_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2024-12-31'] }),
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
        sales_no: Type.Optional(Type.String({ examples: ['S-2024-0001'] })),
        billing_status: Type.Optional(
          Type.Union([Type.Literal('not_billed'), Type.Literal('billed'), Type.Literal('none')], {
            examples: ['not_billed'],
          }),
        ),
        collection_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('not_settled'),
              Type.Literal('partially_settled'),
              Type.Literal('settled'),
              Type.Literal('none'),
            ],
            { examples: ['not_settled'] },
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
    '/sales',
    tbValidator(
      'json',
      Type.Intersect([
        WithCompanyIdSchema,
        Type.Object(
          {
            sales_order_id: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 26,
                  maxLength: 26,
                  description: '受注ID',
                  examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
                Type.Null(),
              ]),
            ),
            delivery_id: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 26,
                  maxLength: 26,
                  description: '納品ID',
                  examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
                Type.Null(),
              ]),
            ),
            billing_creating_method_type: BillingCreatingMethodTypeSchema,
            revenue_recognition_date: Type.Unknown(),
            customer_id: Type.Unknown(),
            billing_partner_id: Type.Unknown(),
            collecting_partner_id: Type.Unknown(),
            collection_method_type: Type.Unknown(),
            lines: Type.Unknown(),
          },
          { additionalProperties: false },
        ),
        SaleRequestBaseSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales/:id',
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
    '/sales/:id',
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
        SaleRequestBaseSchema,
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
  .post(
    '/sales/:id/cancellation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sales/:id/collection_status',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator('json', SaleCollectionStatusChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

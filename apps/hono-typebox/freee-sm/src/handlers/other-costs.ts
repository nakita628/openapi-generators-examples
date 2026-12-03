import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WithCompanyIdSchema } from '../components'

export const otherCostsHandler = new Hono()
  .get(
    '/other_costs',
    tbValidator(
      'query',
      Type.Object({
        company_id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 9223372036854776000,
            () => 'must be <= 9223372036854776000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_amount_excluding_tax: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
        end_amount_excluding_tax: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
        'business_ids[]': Type.Optional(
          Type.Array(
            Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        other_cost_no: Type.Optional(Type.String({ examples: ['OC-2024-0001'] })),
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
        start_last_updated_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-01-01'] }),
        ),
        end_last_updated_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-05-01'] }),
        ),
        start_incurred_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-01-01'] }),
        ),
        end_incurred_date: Type.Optional(Type.String({ format: 'date', examples: ['2025-12-31'] })),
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
    '/other_costs',
    tbValidator(
      'json',
      Type.Intersect([
        WithCompanyIdSchema,
        Type.Object(
          {
            business_id: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 26,
                  maxLength: 26,
                  description: '案件ID',
                  examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
                Type.Null(),
              ]),
            ),
            amount_excluding_tax: Type.Integer({
              minimum: -999999999999,
              maximum: 999999999999,
              description: '税抜金額',
              examples: [10000],
            }),
            incurred_date: Type.String({
              format: 'date',
              description: '発生日',
              examples: ['2025-04-01'],
            }),
            memo: Type.Optional(
              Type.Union([
                Type.String({ description: 'メモ', examples: ['その他原価メモ'] }),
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
  .get(
    '/other_costs/:id',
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 9223372036854776000,
            () => 'must be <= 9223372036854776000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/other_costs/:id',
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
        Type.Object(
          {
            business_id: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 26,
                  maxLength: 26,
                  description: '案件ID',
                  examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
                Type.Null(),
              ]),
            ),
            amount_excluding_tax: Type.Optional(
              Type.Integer({
                minimum: -999999999999,
                maximum: 999999999999,
                description: '税抜金額',
                examples: [10000],
              }),
            ),
            incurred_date: Type.Optional(
              Type.String({ format: 'date', description: '発生日', examples: ['2025-04-01'] }),
            ),
            memo: Type.Optional(
              Type.Union([
                Type.String({ description: 'メモ', examples: ['その他原価メモ'] }),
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
  .post(
    '/other_costs/:id/restoration',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/other_costs/:id/cancellation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )

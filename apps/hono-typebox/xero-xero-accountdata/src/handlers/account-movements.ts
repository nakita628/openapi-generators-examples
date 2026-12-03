import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const accountMovementsHandler = new Hono().get(
  '/account-movements',
  tbValidator(
    'query',
    Type.Object({
      accountingBasis: Type.Union([Type.Literal('ACCRUAL'), Type.Literal('CASH')]),
      startDate: Type.String({ format: 'date' }),
      endDate: Type.String({ format: 'date' }),
      comparisonPeriodCount: Type.Optional(
        Codec(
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
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      comparisonPeriodSize: Type.Optional(
        Type.Union([
          Type.Literal('DAY'),
          Type.Literal('WEEK'),
          Type.Literal('MONTH'),
          Type.Literal('QUARTER'),
          Type.Literal('YEAR'),
        ]),
      ),
      accountIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { maxItems: 50 })),
      class: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('ASSET'),
            Type.Literal('LIABILITY'),
            Type.Literal('EQUITY'),
            Type.Literal('REVENUE'),
            Type.Literal('EXPENSE'),
          ]),
        ),
      ),
      type: Type.Optional(Type.Array(Type.String())),
      systemAccountCodes: Type.Optional(Type.Array(Type.String())),
      trackingItemIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
      unassignedToTrackingCategoryIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    }),
  ),
  tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String({ format: 'uuid' }) })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const benzingaHandler = new Hono()
  .get(
    '/benzinga/v1/analyst-insights',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        'last_updated.gt': Type.Optional(Type.String()),
        'last_updated.gte': Type.Optional(Type.String()),
        'last_updated.lt': Type.Optional(Type.String()),
        'last_updated.lte': Type.Optional(Type.String()),
        firm: Type.Optional(Type.String()),
        'firm.any_of': Type.Optional(Type.String()),
        'firm.gt': Type.Optional(Type.String()),
        'firm.gte': Type.Optional(Type.String()),
        'firm.lt': Type.Optional(Type.String()),
        'firm.lte': Type.Optional(Type.String()),
        rating_action: Type.Optional(Type.String()),
        'rating_action.any_of': Type.Optional(Type.String()),
        'rating_action.gt': Type.Optional(Type.String()),
        'rating_action.gte': Type.Optional(Type.String()),
        'rating_action.lt': Type.Optional(Type.String()),
        'rating_action.lte': Type.Optional(Type.String()),
        benzinga_firm_id: Type.Optional(Type.String()),
        'benzinga_firm_id.any_of': Type.Optional(Type.String()),
        'benzinga_firm_id.gt': Type.Optional(Type.String()),
        'benzinga_firm_id.gte': Type.Optional(Type.String()),
        'benzinga_firm_id.lt': Type.Optional(Type.String()),
        'benzinga_firm_id.lte': Type.Optional(Type.String()),
        benzinga_rating_id: Type.Optional(Type.String()),
        'benzinga_rating_id.any_of': Type.Optional(Type.String()),
        'benzinga_rating_id.gt': Type.Optional(Type.String()),
        'benzinga_rating_id.gte': Type.Optional(Type.String()),
        'benzinga_rating_id.lt': Type.Optional(Type.String()),
        'benzinga_rating_id.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'last_updated.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/analysts',
    tbValidator(
      'query',
      Type.Object({
        benzinga_id: Type.Optional(Type.String()),
        'benzinga_id.any_of': Type.Optional(Type.String()),
        'benzinga_id.gt': Type.Optional(Type.String()),
        'benzinga_id.gte': Type.Optional(Type.String()),
        'benzinga_id.lt': Type.Optional(Type.String()),
        'benzinga_id.lte': Type.Optional(Type.String()),
        benzinga_firm_id: Type.Optional(Type.String()),
        'benzinga_firm_id.any_of': Type.Optional(Type.String()),
        'benzinga_firm_id.gt': Type.Optional(Type.String()),
        'benzinga_firm_id.gte': Type.Optional(Type.String()),
        'benzinga_firm_id.lt': Type.Optional(Type.String()),
        'benzinga_firm_id.lte': Type.Optional(Type.String()),
        firm_name: Type.Optional(Type.String()),
        'firm_name.any_of': Type.Optional(Type.String()),
        'firm_name.gt': Type.Optional(Type.String()),
        'firm_name.gte': Type.Optional(Type.String()),
        'firm_name.lt': Type.Optional(Type.String()),
        'firm_name.lte': Type.Optional(Type.String()),
        full_name: Type.Optional(Type.String()),
        'full_name.any_of': Type.Optional(Type.String()),
        'full_name.gt': Type.Optional(Type.String()),
        'full_name.gte': Type.Optional(Type.String()),
        'full_name.lt': Type.Optional(Type.String()),
        'full_name.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'full_name.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/bulls-bears-say',
    tbValidator(
      'query',
      Type.Object({
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        benzinga_id: Type.Optional(Type.String()),
        'benzinga_id.any_of': Type.Optional(Type.String()),
        'benzinga_id.gt': Type.Optional(Type.String()),
        'benzinga_id.gte': Type.Optional(Type.String()),
        'benzinga_id.lt': Type.Optional(Type.String()),
        'benzinga_id.lte': Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        'last_updated.gt': Type.Optional(Type.String()),
        'last_updated.gte': Type.Optional(Type.String()),
        'last_updated.lt': Type.Optional(Type.String()),
        'last_updated.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 5000,
              () => 'must be <= 5000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'ticker.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/consensus-ratings/:ticker',
    tbValidator('param', Type.Object({ ticker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/earnings',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        importance: Type.Optional(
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
        'importance.any_of': Type.Optional(Type.String()),
        'importance.gt': Type.Optional(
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
        'importance.gte': Type.Optional(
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
        'importance.lt': Type.Optional(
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
        'importance.lte': Type.Optional(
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
        last_updated: Type.Optional(Type.String()),
        'last_updated.any_of': Type.Optional(Type.String()),
        'last_updated.gt': Type.Optional(Type.String()),
        'last_updated.gte': Type.Optional(Type.String()),
        'last_updated.lt': Type.Optional(Type.String()),
        'last_updated.lte': Type.Optional(Type.String()),
        date_status: Type.Optional(Type.String()),
        'date_status.any_of': Type.Optional(Type.String()),
        'date_status.gt': Type.Optional(Type.String()),
        'date_status.gte': Type.Optional(Type.String()),
        'date_status.lt': Type.Optional(Type.String()),
        'date_status.lte': Type.Optional(Type.String()),
        eps_surprise_percent: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'eps_surprise_percent.any_of': Type.Optional(Type.String()),
        'eps_surprise_percent.gt': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'eps_surprise_percent.gte': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'eps_surprise_percent.lt': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'eps_surprise_percent.lte': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        revenue_surprise_percent: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'revenue_surprise_percent.any_of': Type.Optional(Type.String()),
        'revenue_surprise_percent.gt': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'revenue_surprise_percent.gte': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'revenue_surprise_percent.lt': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'revenue_surprise_percent.lte': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fiscal_year: Type.Optional(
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
        'fiscal_year.any_of': Type.Optional(Type.String()),
        'fiscal_year.gt': Type.Optional(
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
        'fiscal_year.gte': Type.Optional(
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
        'fiscal_year.lt': Type.Optional(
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
        'fiscal_year.lte': Type.Optional(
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
        fiscal_period: Type.Optional(Type.String()),
        'fiscal_period.any_of': Type.Optional(Type.String()),
        'fiscal_period.gt': Type.Optional(Type.String()),
        'fiscal_period.gte': Type.Optional(Type.String()),
        'fiscal_period.lt': Type.Optional(Type.String()),
        'fiscal_period.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'last_updated.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/firms',
    tbValidator(
      'query',
      Type.Object({
        benzinga_id: Type.Optional(Type.String()),
        'benzinga_id.any_of': Type.Optional(Type.String()),
        'benzinga_id.gt': Type.Optional(Type.String()),
        'benzinga_id.gte': Type.Optional(Type.String()),
        'benzinga_id.lt': Type.Optional(Type.String()),
        'benzinga_id.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'name.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/guidance',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        positioning: Type.Optional(Type.String()),
        'positioning.any_of': Type.Optional(Type.String()),
        'positioning.gt': Type.Optional(Type.String()),
        'positioning.gte': Type.Optional(Type.String()),
        'positioning.lt': Type.Optional(Type.String()),
        'positioning.lte': Type.Optional(Type.String()),
        importance: Type.Optional(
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
        'importance.any_of': Type.Optional(Type.String()),
        'importance.gt': Type.Optional(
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
        'importance.gte': Type.Optional(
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
        'importance.lt': Type.Optional(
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
        'importance.lte': Type.Optional(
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
        last_updated: Type.Optional(Type.String()),
        'last_updated.any_of': Type.Optional(Type.String()),
        'last_updated.gt': Type.Optional(Type.String()),
        'last_updated.gte': Type.Optional(Type.String()),
        'last_updated.lt': Type.Optional(Type.String()),
        'last_updated.lte': Type.Optional(Type.String()),
        fiscal_year: Type.Optional(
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
        'fiscal_year.any_of': Type.Optional(Type.String()),
        'fiscal_year.gt': Type.Optional(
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
        'fiscal_year.gte': Type.Optional(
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
        'fiscal_year.lt': Type.Optional(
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
        'fiscal_year.lte': Type.Optional(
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
        fiscal_period: Type.Optional(Type.String()),
        'fiscal_period.any_of': Type.Optional(Type.String()),
        'fiscal_period.gt': Type.Optional(Type.String()),
        'fiscal_period.gte': Type.Optional(Type.String()),
        'fiscal_period.lt': Type.Optional(Type.String()),
        'fiscal_period.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'date.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/ratings',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        importance: Type.Optional(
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
        'importance.gt': Type.Optional(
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
        'importance.gte': Type.Optional(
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
        'importance.lt': Type.Optional(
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
        'importance.lte': Type.Optional(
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
        last_updated: Type.Optional(Type.String()),
        'last_updated.gt': Type.Optional(Type.String()),
        'last_updated.gte': Type.Optional(Type.String()),
        'last_updated.lt': Type.Optional(Type.String()),
        'last_updated.lte': Type.Optional(Type.String()),
        rating_action: Type.Optional(Type.String()),
        'rating_action.any_of': Type.Optional(Type.String()),
        'rating_action.gt': Type.Optional(Type.String()),
        'rating_action.gte': Type.Optional(Type.String()),
        'rating_action.lt': Type.Optional(Type.String()),
        'rating_action.lte': Type.Optional(Type.String()),
        price_target_action: Type.Optional(Type.String()),
        'price_target_action.any_of': Type.Optional(Type.String()),
        'price_target_action.gt': Type.Optional(Type.String()),
        'price_target_action.gte': Type.Optional(Type.String()),
        'price_target_action.lt': Type.Optional(Type.String()),
        'price_target_action.lte': Type.Optional(Type.String()),
        benzinga_id: Type.Optional(Type.String()),
        'benzinga_id.any_of': Type.Optional(Type.String()),
        'benzinga_id.gt': Type.Optional(Type.String()),
        'benzinga_id.gte': Type.Optional(Type.String()),
        'benzinga_id.lt': Type.Optional(Type.String()),
        'benzinga_id.lte': Type.Optional(Type.String()),
        benzinga_analyst_id: Type.Optional(Type.String()),
        'benzinga_analyst_id.any_of': Type.Optional(Type.String()),
        'benzinga_analyst_id.gt': Type.Optional(Type.String()),
        'benzinga_analyst_id.gte': Type.Optional(Type.String()),
        'benzinga_analyst_id.lt': Type.Optional(Type.String()),
        'benzinga_analyst_id.lte': Type.Optional(Type.String()),
        benzinga_firm_id: Type.Optional(Type.String()),
        'benzinga_firm_id.any_of': Type.Optional(Type.String()),
        'benzinga_firm_id.gt': Type.Optional(Type.String()),
        'benzinga_firm_id.gte': Type.Optional(Type.String()),
        'benzinga_firm_id.lt': Type.Optional(Type.String()),
        'benzinga_firm_id.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'last_updated.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v2/news',
    tbValidator(
      'query',
      Type.Object({
        published: Type.Optional(Type.String()),
        'published.gt': Type.Optional(Type.String()),
        'published.gte': Type.Optional(Type.String()),
        'published.lt': Type.Optional(Type.String()),
        'published.lte': Type.Optional(Type.String()),
        channels: Type.Optional(Type.String()),
        'channels.all_of': Type.Optional(Type.String()),
        'channels.any_of': Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
        'tags.all_of': Type.Optional(Type.String()),
        'tags.any_of': Type.Optional(Type.String()),
        author: Type.Optional(Type.String()),
        'author.any_of': Type.Optional(Type.String()),
        'author.gt': Type.Optional(Type.String()),
        'author.gte': Type.Optional(Type.String()),
        'author.lt': Type.Optional(Type.String()),
        'author.lte': Type.Optional(Type.String()),
        stocks: Type.Optional(Type.String()),
        'stocks.all_of': Type.Optional(Type.String()),
        'stocks.any_of': Type.Optional(Type.String()),
        tickers: Type.Optional(Type.String()),
        'tickers.all_of': Type.Optional(Type.String()),
        'tickers.any_of': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'published.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

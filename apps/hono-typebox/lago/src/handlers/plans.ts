import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PlanCreateInputSchema,
  PlanUpdateInputSchema,
  EntitlementUpdateInputSchema,
  PlanMetadataResponseSchema,
  ChargeCreateInputSchema,
  ChargeUpdateInputSchema,
  ChargeDeleteInputSchema,
  ChargeFilterCreateInputSchema,
  ChargeFilterUpdateInputSchema,
  ChargeFilterDeleteInputSchema,
  FixedChargeCreateInputSchema,
  FixedChargeUpdateInputSchema,
  FixedChargeDeleteInputSchema,
} from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/plans', tbValidator('json', PlanCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/plans/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    tbValidator('json', PlanUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/entitlements',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/entitlements',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    tbValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/plans/:code/entitlements',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    tbValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/entitlements/:feature_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        feature_code: Type.String({ examples: ['seats'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        feature_code: Type.String({ examples: ['seats'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code/privileges/:privilege_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        feature_code: Type.String({ examples: ['seats'] }),
        privilege_code: Type.String({ examples: ['max_admins'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/metadata',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    tbValidator('json', PlanMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/metadata',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/plans/:code/metadata',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    tbValidator('json', PlanMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/metadata/:key',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        key: Type.String({ examples: ['external_id'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    tbValidator('json', ChargeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
      }),
    ),
    tbValidator('json', ChargeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
      }),
    ),
    tbValidator('json', ChargeDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges/:charge_code/filters',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
      }),
    ),
    tbValidator('json', ChargeFilterCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
        filter_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
        filter_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', ChargeFilterUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
        filter_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', ChargeFilterDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/fixed_charges',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup'] }) })),
    tbValidator('json', FixedChargeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        fixed_charge_code: Type.String({ examples: ['setup_fee_charge'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        fixed_charge_code: Type.String({ examples: ['setup_fee_charge'] }),
      }),
    ),
    tbValidator('json', FixedChargeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['startup'] }),
        fixed_charge_code: Type.String({ examples: ['setup_fee_charge'] }),
      }),
    ),
    tbValidator('json', FixedChargeDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  NextPageSchema,
  RateOrPlaceholderCompactSchema,
  RateRequestSchema,
  RateResponseSchema,
  RateUpdateRequestSchema,
} from '../../components/schemas'

export const RatesModel = {
  getRatesQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    parent: t.Optional(t.String()),
    resource: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(t.Array(t.UnionEnum(['offset', 'path', 'uri'], { default: undefined }))),
  }),
  getRatesResponse200: t.Object({
    data: t.Optional(t.Array(RateOrPlaceholderCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  createRateQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'created_by',
            'created_by.name',
            'currency_code',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'rate',
            'resource',
            'resource.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  createRateBody: t.Object({ data: t.Optional(RateRequestSchema) }),
  createRateResponse201: t.Object({ data: t.Optional(RateResponseSchema) }),
  getRateParams: t.Object({ rate_gid: t.String() }),
  getRateQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'created_by',
            'created_by.name',
            'currency_code',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'rate',
            'resource',
            'resource.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getRateResponse200: t.Object({ data: t.Optional(RateResponseSchema) }),
  updateRateParams: t.Object({ rate_gid: t.String() }),
  updateRateQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'created_by',
            'created_by.name',
            'currency_code',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'rate',
            'resource',
            'resource.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateRateBody: t.Object({ data: t.Optional(RateUpdateRequestSchema) }),
  updateRateResponse200: t.Object({ data: t.Optional(RateResponseSchema) }),
  deleteRateParams: t.Object({ rate_gid: t.String() }),
  deleteRateQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteRateResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type RatesModel = { [k in keyof typeof RatesModel]: UnwrapSchema<(typeof RatesModel)[k]> }

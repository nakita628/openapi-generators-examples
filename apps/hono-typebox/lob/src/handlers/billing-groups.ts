import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  DateFilterSchema,
  BgIdSchema,
  BillingGroupBaseSchema,
  BillingGroupEditableSchema,
} from '../components'

export const billingGroupsHandler = new Hono()
  .get(
    '/billing_groups/:bg_id',
    tbValidator('param', Type.Object({ bg_id: BgIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups/:bg_id',
    tbValidator('param', Type.Object({ bg_id: BgIdSchema })),
    tbValidator('json', BillingGroupBaseSchema),
    tbValidator('form', BillingGroupBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing_groups',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.String())),
        date_created: Type.Optional(DateFilterSchema),
        date_modified: Type.Optional(DateFilterSchema),
        sort_by: Type.Optional(
          Type.Intersect([
            Type.Object({
              date_created: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
              date_modified: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
            }),
            Type.Union([Type.Any(), Type.Any()]),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups',
    tbValidator('json', BillingGroupEditableSchema),
    tbValidator('form', BillingGroupEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )

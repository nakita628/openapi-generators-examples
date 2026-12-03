import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DiscountGroupCreateSchema, DiscountGroupUpdateSchema } from '../components'

export const discountGroupsHandler = new Hono()
  .get(
    '/discount-groups',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/discount-groups', tbValidator('json', DiscountGroupCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/discount-groups/:discount_group_id',
    tbValidator(
      'param',
      Type.Object({ discount_group_id: Type.String({ pattern: '^dsg_[a-z\\d]{26}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discount-groups/:discount_group_id',
    tbValidator(
      'param',
      Type.Object({ discount_group_id: Type.String({ pattern: '^dsg_[a-z\\d]{26}$' }) }),
    ),
    tbValidator('json', DiscountGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )

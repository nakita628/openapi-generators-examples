import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ResourceIdSchema, SubscriptionCancellationSchema } from '../components'

export const subscriptionCancellationsHandler = new Hono()
  .get(
    '/subscription-cancellations',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription-cancellations',
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', SubscriptionCancellationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription-cancellations/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscription-cancellations/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', SubscriptionCancellationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscription-cancellations/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )

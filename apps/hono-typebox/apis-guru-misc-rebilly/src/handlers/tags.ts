import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ResourceIdSchema, TagSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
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
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag',
    tbValidator('param', Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag',
    tbValidator('param', Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tags/:tag',
    tbValidator('param', Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers',
    tbValidator('param', Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator(
      'json',
      Type.Object({
        customerIds: Type.Array(Type.String(), {
          minItems: 1,
          maxItems: 1000,
          description: 'The list of customer IDs.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers',
    tbValidator('param', Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator(
      'json',
      Type.Object({
        customerIds: Type.Array(Type.String(), {
          minItems: 1,
          maxItems: 1000,
          description: 'The list of customer IDs.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers/:customerId',
    tbValidator(
      'param',
      Type.Object({
        tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }),
        customerId: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers/:customerId',
    tbValidator(
      'param',
      Type.Object({
        tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }),
        customerId: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )

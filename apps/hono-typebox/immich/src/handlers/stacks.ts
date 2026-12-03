import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BulkIdsDtoSchema, StackCreateDtoSchema, StackUpdateDtoSchema } from '../components'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    tbValidator(
      'query',
      Type.Object({
        primaryAssetId: Type.Optional(
          Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stacks', tbValidator('json', StackCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/stacks', tbValidator('json', BulkIdsDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stacks/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stacks/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator('json', StackUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:id/assets/:assetId',
    tbValidator(
      'param',
      Type.Object({
        assetId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

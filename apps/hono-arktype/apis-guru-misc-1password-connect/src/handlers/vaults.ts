import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FullItemSchema, PatchSchema } from '../components'

export const vaultsHandler = new Hono()
  .get('/vaults', sValidator('query', type({ 'filter?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/vaults/:vaultUuid',
    sValidator('param', type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items',
    sValidator('param', type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vaults/:vaultUuid/items',
    sValidator('param', type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) })),
    sValidator('json', FullItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
      }),
    ),
    sValidator('json', FullItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
      }),
    ),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files',
    sValidator('param', type({ vaultUuid: 'string.uuid', itemUuid: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'inline_files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid',
    sValidator(
      'param',
      type({ vaultUuid: 'string.uuid', itemUuid: 'string.uuid', fileUuid: 'string.uuid' }),
    ),
    sValidator(
      'query',
      type({
        'inline_files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid/content',
    sValidator(
      'param',
      type({ vaultUuid: 'string.uuid', itemUuid: 'string.uuid', fileUuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

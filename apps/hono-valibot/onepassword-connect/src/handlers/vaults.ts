import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FullItemSchema, PatchSchema } from '../components'

export const vaultsHandler = new Hono()
  .get(
    '/vaults',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(v.string(), v.metadata({ examples: ['name eq "Some Vault Name"'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid',
    sValidator('param', v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items',
    sValidator('param', v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(v.string(), v.metadata({ examples: ['title eq "Some Item Name"'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vaults/:vaultUuid/items',
    sValidator('param', v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) })),
    sValidator('json', FullItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      }),
    ),
    sValidator('json', FullItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      }),
    ),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files',
    sValidator(
      'param',
      v.object({
        vaultUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          inline_files: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid',
    sValidator(
      'param',
      v.object({
        vaultUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fileUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          inline_files: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid/content',
    sValidator(
      'param',
      v.object({
        vaultUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fileUuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

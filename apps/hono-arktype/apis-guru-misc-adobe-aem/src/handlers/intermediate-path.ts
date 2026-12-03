import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const intermediatePathHandler = new Hono()
  .post(
    '/:intermediatePath/:authorizableId.ks.html',
    sValidator('param', type({ intermediatePath: 'string', authorizableId: 'string' })),
    sValidator(
      'query',
      type({
        ':operation?': 'string',
        'currentPassword?': 'string',
        'newPassword?': 'string',
        'rePassword?': 'string',
        'keyPassword?': 'string',
        'keyStorePass?': 'string',
        'alias?': 'string',
        'newAlias?': 'string',
        'removeAlias?': 'string',
      }),
    ),
    sValidator('form', type({ 'cert-chain?': 'File', 'keyStore?': 'File', 'pk?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId.ks.json',
    sValidator('param', type({ intermediatePath: 'string', authorizableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    sValidator('param', type({ intermediatePath: 'string', authorizableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

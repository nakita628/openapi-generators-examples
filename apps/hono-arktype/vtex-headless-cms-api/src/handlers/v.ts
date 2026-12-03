import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const vHandler = new Hono()
  .get('/_v/cms/api/:builderId/', sValidator('param', type({ builderId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/_v/cms/api/:builderId/:content-type',
    sValidator('param', type({ builderId: 'string', 'content-type': 'string' })),
    sValidator(
      'query',
      type({ 'versionId?': 'string', 'releaseId?': 'string', 'filters[{field}]?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type/:document-id/',
    sValidator(
      'param',
      type({ builderId: 'string', 'content-type': 'string', 'document-id': 'string' }),
    ),
    sValidator('query', type({ 'versionId?': 'string', 'releaseId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

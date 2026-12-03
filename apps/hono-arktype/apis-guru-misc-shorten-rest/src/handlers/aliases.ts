import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAliasModelSchema } from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    sValidator('query', type({ 'domainName?': 'string', aliasName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases',
    sValidator('query', type({ 'domainName?': 'string', aliasName: 'string' })),
    sValidator('json', CreateAliasModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aliases',
    sValidator('query', type({ 'domainName?': 'string', 'aliasName?': 'string' })),
    sValidator('json', CreateAliasModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases',
    sValidator('query', type({ 'domainName?': 'string', aliasName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aliases/all',
    sValidator(
      'query',
      type({
        'domainName?': 'string',
        'continueFrom?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

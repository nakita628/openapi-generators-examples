import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PossibleListsSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/docs/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/',
    sValidator(
      'query',
      type({
        'list?': PossibleListsSchema,
        'values?': 'string',
        'noduplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'goodnamesonly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'description?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-referrer?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/names/',
    sValidator(
      'query',
      type({
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        'list?': PossibleListsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/lists/', sValidator('query', type({ 'list?': PossibleListsSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/swatch/',
    sValidator(
      'query',
      type({ color: type('string').and(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/), 'name?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DesignDuplicateInputSchema, DesignInputSchema } from '../components'

export const designsHandler = new Hono()
  .get(
    '/designs',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page_token?': 'string',
        'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/designs', sValidator('json', DesignInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/designs/pre-builts',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page_token?': 'string',
        'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/designs/pre-builts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/designs/pre-builts/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', DesignDuplicateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/designs/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/designs/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', DesignDuplicateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/designs/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/designs/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'categories?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The list of categories applied to the design'),
        'generate_plain_content?': type('boolean').describe(
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        ),
        'html_content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe('The HTML content of the Design.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the Design.'),
        'plain_content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe('Plain text content of the Design.'),
        'subject?': type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('Subject of the Design.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

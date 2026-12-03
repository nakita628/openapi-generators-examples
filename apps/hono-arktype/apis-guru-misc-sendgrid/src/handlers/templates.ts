import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TransactionalTemplateVersionCreateSchema } from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    sValidator(
      'query',
      type({
        'generations?': "'legacy' | 'dynamic' | 'legacy,dynamic'",
        page_size: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'page_token?': 'string',
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'generation?': type("'legacy' | 'dynamic'").describe(
          'Defines whether the template supports dynamic replacement.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name for the new transactional template.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name for the new transactional template.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the transactional template.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/versions',
    sValidator('param', type({ template_id: 'string.uuid' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', TransactionalTemplateVersionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/versions/:version_id',
    sValidator('param', type({ template_id: 'string.uuid', version_id: 'string.uuid' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:template_id/versions/:version_id',
    sValidator('param', type({ template_id: 'string.uuid', version_id: 'string.uuid' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:template_id/versions/:version_id',
    sValidator('param', type({ template_id: 'string.uuid', version_id: 'string.uuid' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', TransactionalTemplateVersionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/versions/:version_id/activate',
    sValidator('param', type({ template_id: 'string.uuid', version_id: 'string.uuid' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

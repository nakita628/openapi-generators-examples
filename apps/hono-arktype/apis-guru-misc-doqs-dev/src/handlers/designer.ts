import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateOrUpdateTemplateRequestSchema,
  GeneratePDFPayloadSchema,
  PreviewModelSchema,
} from '../components'

export const designerHandler = new Hono()
  .get(
    '/designer/templates/',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/designer/templates/', sValidator('json', CreateOrUpdateTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/designer/templates/preview', sValidator('json', PreviewModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/designer/templates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/designer/templates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CreateOrUpdateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/designer/templates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/designer/templates/:id/generate',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', GeneratePDFPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const submissionsHandler = new Hono()
  .get(
    '/submissions',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'created_after?': 'string',
        'created_before?': 'string',
        'type?': 'string',
        'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/submissions/batches',
    sValidator(
      'json',
      type({
        'metadata?': type({}),
        submissions: type(
          type({
            'css?': 'string',
            data: type({}),
            'html?': 'string',
            'metadata?': type({}),
            template_id: 'string | null',
            'test?': 'boolean',
          }),
        ).array(),
        'template_id?': 'string | null',
        'test?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/submissions/batches/:submission_batch_id',
    sValidator('param', type({ submission_batch_id: 'string' })),
    sValidator(
      'query',
      type({
        'include_submissions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/submissions/:submission_id',
    sValidator('param', type({ submission_id: 'string' })),
    sValidator(
      'query',
      type({
        'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/submissions/:submission_id',
    sValidator('param', type({ submission_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

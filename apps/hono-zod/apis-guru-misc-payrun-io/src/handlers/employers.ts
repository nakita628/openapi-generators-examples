import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmployerSchema } from '../components'

export const employersHandler = new Hono()
  .get(
    '/Employers',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employers',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/Summary',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/Tag/:TagId',
    sValidator('param', z.object({ TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/Tags',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/:EffectiveDate',
    sValidator('param', z.object({ EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employers/:EffectiveDate/Summary',
    sValidator('param', z.object({ EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

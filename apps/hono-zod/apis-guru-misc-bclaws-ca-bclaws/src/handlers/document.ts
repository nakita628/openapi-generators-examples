import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentHandler = new Hono()
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId',
    sValidator(
      'param',
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/search/:searchString',
    sValidator(
      'param',
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
        searchString: z.string().default('water'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml',
    sValidator(
      'param',
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml/search/:searchString',
    sValidator(
      'param',
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
        searchString: z.string().default('water'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

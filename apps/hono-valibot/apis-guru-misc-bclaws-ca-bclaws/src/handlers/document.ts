import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const documentHandler = new Hono()
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId',
    sValidator(
      'param',
      v.object({
        aspectId: v.optional(
          v.picklist([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]),
          'complete',
        ),
        civixIndexId: v.optional(v.string(), 'statreg'),
        civixDocumentId: v.optional(v.string(), '01009_01'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/search/:searchString',
    sValidator(
      'param',
      v.object({
        aspectId: v.optional(
          v.picklist([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]),
          'complete',
        ),
        civixIndexId: v.optional(v.string(), 'statreg'),
        civixDocumentId: v.optional(v.string(), '01009_01'),
        searchString: v.optional(v.string(), 'water'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml',
    sValidator(
      'param',
      v.object({
        aspectId: v.optional(
          v.picklist([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]),
          'complete',
        ),
        civixIndexId: v.optional(v.string(), 'statreg'),
        civixDocumentId: v.optional(v.string(), '01009_01'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml/search/:searchString',
    sValidator(
      'param',
      v.object({
        aspectId: v.optional(
          v.picklist([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]),
          'complete',
        ),
        civixIndexId: v.optional(v.string(), 'statreg'),
        civixDocumentId: v.optional(v.string(), '01009_01'),
        searchString: v.optional(v.string(), 'water'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

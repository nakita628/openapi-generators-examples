import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getContentAspectIdHandler = defineHandler({
  param: v.object({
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
  }),
})

export const getContentAspectIdCivixDocumentIdHandler = defineHandler({
  param: v.object({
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
    civixDocumentId: v.optional(v.string(), 'statreg'),
  }),
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdHandler = defineHandler({
  param: v.object({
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
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringHandler =
  defineHandler({
    param: v.object({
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
  })

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlHandler = defineHandler({
  param: v.object({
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
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringHandler =
  defineHandler({
    param: v.object({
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
  })

export const getSearchAspectIdFullsearchHandler = defineHandler({
  param: v.object({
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
  }),
  query: v.object({
    q: v.optional(v.string(), 'water'),
    s: v.optional(v.string(), '0'),
    e: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    nFrag: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    lFrag: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
})

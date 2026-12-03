import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getContentAspectIdHandler = defineHandler({
  param: z.object({
    aspectId: z
      .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
      .default('complete'),
  }),
})

export const getContentAspectIdCivixDocumentIdHandler = defineHandler({
  param: z.object({
    aspectId: z
      .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
      .default('complete'),
    civixDocumentId: z.string().default('statreg'),
  }),
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdHandler = defineHandler({
  param: z.object({
    aspectId: z
      .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
      .default('complete'),
    civixIndexId: z.string().default('statreg'),
    civixDocumentId: z.string().default('01009_01'),
  }),
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringHandler =
  defineHandler({
    param: z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
      civixIndexId: z.string().default('statreg'),
      civixDocumentId: z.string().default('01009_01'),
      searchString: z.string().default('water'),
    }),
  })

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlHandler = defineHandler({
  param: z.object({
    aspectId: z
      .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
      .default('complete'),
    civixIndexId: z.string().default('statreg'),
    civixDocumentId: z.string().default('01009_01'),
  }),
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringHandler =
  defineHandler({
    param: z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
      civixIndexId: z.string().default('statreg'),
      civixDocumentId: z.string().default('01009_01'),
      searchString: z.string().default('water'),
    }),
  })

export const getSearchAspectIdFullsearchHandler = defineHandler({
  param: z.object({
    aspectId: z
      .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
      .default('complete'),
  }),
  query: z.object({
    q: z.string().default('water'),
    s: z.string().default('0'),
    e: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20),
    nFrag: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(5),
    lFrag: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100),
  }),
})

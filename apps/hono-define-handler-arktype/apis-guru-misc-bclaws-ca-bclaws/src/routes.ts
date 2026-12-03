import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getContentAspectIdHandler = defineHandler({
  param: {
    '~standard': type({
      aspectId:
        "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
    })['~standard'],
  },
})

export const getContentAspectIdCivixDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      aspectId:
        "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
      civixDocumentId: 'string',
    })['~standard'],
  },
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      aspectId:
        "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
      civixIndexId: 'string',
      civixDocumentId: 'string',
    })['~standard'],
  },
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringHandler =
  defineHandler({
    param: {
      '~standard': type({
        aspectId:
          "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
        civixIndexId: 'string',
        civixDocumentId: 'string',
        searchString: 'string',
      })['~standard'],
    },
  })

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlHandler = defineHandler({
  param: {
    '~standard': type({
      aspectId:
        "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
      civixIndexId: 'string',
      civixDocumentId: 'string',
    })['~standard'],
  },
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringHandler =
  defineHandler({
    param: {
      '~standard': type({
        aspectId:
          "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
        civixIndexId: 'string',
        civixDocumentId: 'string',
        searchString: 'string',
      })['~standard'],
    },
  })

export const getSearchAspectIdFullsearchHandler = defineHandler({
  param: {
    '~standard': type({
      aspectId:
        "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      q: 'string',
      s: 'string',
      e: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      nFrag: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      lFrag: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

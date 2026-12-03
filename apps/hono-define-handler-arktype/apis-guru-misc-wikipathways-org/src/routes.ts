import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postCreatePathwayHandler = defineHandler({
  query: {
    '~standard': type({
      gpml: 'string',
      auth: 'string',
      username: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getFindInteractionsHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getFindPathwaysByLiteratureHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getFindPathwaysByTextHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'species?': 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getFindPathwaysByXrefHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'codes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetColoredPathwayHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      revision: 'string',
      graphId: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      color: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      fileType: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetCurationTagHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      'timestamp?': 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetCurationTagsHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetCurationTagsByNameHandler = defineHandler({
  query: {
    '~standard': type({
      tagName: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetOntologyTermsByPathwayHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetPathwayHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      'revision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetPathwayAsHandler = defineHandler({
  query: {
    '~standard': type({
      fileType: 'string',
      pwId: 'string',
      'revision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetPathwayHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      timestamp: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetPathwayInfoHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetPathwaysByOntologyTermHandler = defineHandler({
  query: {
    '~standard': type({
      term: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetPathwaysByParentOntologyTermHandler = defineHandler({
  query: {
    '~standard': type({
      term: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetRecentChangesHandler = defineHandler({
  query: {
    '~standard': type({
      timestamp: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetUserByOrcidHandler = defineHandler({
  query: {
    '~standard': type({
      orcid: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getGetXrefListHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      code: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getListOrganismsHandler = defineHandler({
  query: {
    '~standard': type({ 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" })[
      '~standard'
    ],
  },
})

export const getListPathwaysHandler = defineHandler({
  query: {
    '~standard': type({
      'organism?': 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getLoginHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      pass: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getRemoveCurationTagHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      tagName: 'string',
      auth: 'string',
      username: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getRemoveOntologyTagHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      termId: 'string',
      auth: 'string',
      user: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getSaveCurationTagHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      tagName: 'string',
      text: 'string',
      revision: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      auth: 'string',
      username: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getSaveOntologyTagHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      term: 'string',
      termId: 'string',
      auth: 'string',
      user: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

export const getUpdatePathwayHandler = defineHandler({
  query: {
    '~standard': type({
      pwId: 'string',
      description: 'string',
      gpml: 'string',
      revision: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      auth: 'string',
      username: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    })['~standard'],
  },
})

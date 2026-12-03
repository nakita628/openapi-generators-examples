import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postCreatePathwayHandler = defineHandler({
  query: z.object({
    gpml: z.string(),
    auth: z.string(),
    username: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getFindInteractionsHandler = defineHandler({
  query: z.object({
    query: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getFindPathwaysByLiteratureHandler = defineHandler({
  query: z.object({
    query: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getFindPathwaysByTextHandler = defineHandler({
  query: z.object({
    query: z.string(),
    species: z.string().exactOptional(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getFindPathwaysByXrefHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.any()),
    ),
    codes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()),
      )
      .exactOptional(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetColoredPathwayHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    revision: z.string(),
    graphId: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.any()),
    ),
    color: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.any()),
    ),
    fileType: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetCurationTagHistoryHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    timestamp: z.string().exactOptional(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetCurationTagsHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetCurationTagsByNameHandler = defineHandler({
  query: z.object({
    tagName: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetOntologyTermsByPathwayHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetPathwayHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    revision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetPathwayAsHandler = defineHandler({
  query: z.object({
    fileType: z.string(),
    pwId: z.string(),
    revision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetPathwayHistoryHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    timestamp: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetPathwayInfoHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetPathwaysByOntologyTermHandler = defineHandler({
  query: z.object({
    term: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetPathwaysByParentOntologyTermHandler = defineHandler({
  query: z.object({
    term: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetRecentChangesHandler = defineHandler({
  query: z.object({
    timestamp: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetUserByOrcidHandler = defineHandler({
  query: z.object({
    orcid: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getGetXrefListHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    code: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getListOrganismsHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getListPathwaysHandler = defineHandler({
  query: z.object({
    organism: z.string().exactOptional(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getLoginHandler = defineHandler({
  query: z.object({
    name: z.string(),
    pass: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getRemoveCurationTagHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    tagName: z.string(),
    auth: z.string(),
    username: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getRemoveOntologyTagHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    termId: z.string(),
    auth: z.string(),
    user: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getSaveCurationTagHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    tagName: z.string(),
    text: z.string(),
    revision: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    auth: z.string(),
    username: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getSaveOntologyTagHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    term: z.string(),
    termId: z.string(),
    auth: z.string(),
    user: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

export const getUpdatePathwayHandler = defineHandler({
  query: z.object({
    pwId: z.string(),
    description: z.string(),
    gpml: z.string(),
    revision: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    auth: z.string(),
    username: z.string(),
    format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
  }),
})

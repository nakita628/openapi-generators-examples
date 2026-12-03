import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postCreatePathwayHandler = defineHandler({
  query: v.object({
    gpml: v.string(),
    auth: v.string(),
    username: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getFindInteractionsHandler = defineHandler({
  query: v.object({
    query: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getFindPathwaysByLiteratureHandler = defineHandler({
  query: v.object({
    query: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getFindPathwaysByTextHandler = defineHandler({
  query: v.object({
    query: v.string(),
    species: v.optional(v.string()),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getFindPathwaysByXrefHandler = defineHandler({
  query: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.any()),
    ),
    codes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
    ),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetColoredPathwayHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    revision: v.string(),
    graphId: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.any()),
    ),
    color: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.any()),
    ),
    fileType: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetCurationTagHistoryHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    timestamp: v.optional(v.string()),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetCurationTagsHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetCurationTagsByNameHandler = defineHandler({
  query: v.object({
    tagName: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetOntologyTermsByPathwayHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetPathwayHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    revision: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetPathwayAsHandler = defineHandler({
  query: v.object({
    fileType: v.string(),
    pwId: v.string(),
    revision: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetPathwayHistoryHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    timestamp: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetPathwayInfoHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetPathwaysByOntologyTermHandler = defineHandler({
  query: v.object({
    term: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetPathwaysByParentOntologyTermHandler = defineHandler({
  query: v.object({
    term: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetRecentChangesHandler = defineHandler({
  query: v.object({
    timestamp: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetUserByOrcidHandler = defineHandler({
  query: v.object({
    orcid: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getGetXrefListHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    code: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getListOrganismsHandler = defineHandler({
  query: v.object({
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getListPathwaysHandler = defineHandler({
  query: v.object({
    organism: v.optional(v.string()),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getLoginHandler = defineHandler({
  query: v.object({
    name: v.string(),
    pass: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getRemoveCurationTagHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    tagName: v.string(),
    auth: v.string(),
    username: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getRemoveOntologyTagHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    termId: v.string(),
    auth: v.string(),
    user: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getSaveCurationTagHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    tagName: v.string(),
    text: v.string(),
    revision: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    auth: v.string(),
    username: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getSaveOntologyTagHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    term: v.string(),
    termId: v.string(),
    auth: v.string(),
    user: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

export const getUpdatePathwayHandler = defineHandler({
  query: v.object({
    pwId: v.string(),
    description: v.string(),
    gpml: v.string(),
    revision: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    auth: v.string(),
    username: v.string(),
    format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
  }),
})

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postDumpsHandler = defineHandler({})

export const getHealthHandler = defineHandler({})

export const getIndexesHandler = defineHandler({
  query: z.object({
    offset: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['2'] })
      .exactOptional(),
  }),
})

export const postIndexesHandler = defineHandler({
  json: z.object({
    primaryKey: z
      .string()
      .meta({ examples: ['number'] })
      .exactOptional(),
    uid: z
      .string()
      .meta({ examples: ['books'] })
      .exactOptional(),
  }),
})

export const getIndexesBooksHandler = defineHandler({})

export const deleteIndexesBooksHandler = defineHandler({})

export const patchIndexesBooksHandler = defineHandler({
  json: z.object({
    primaryKey: z
      .string()
      .meta({ examples: ['title'] })
      .exactOptional(),
  }),
})

export const getIndexesBooksDocumentsHandler = defineHandler({
  query: z.object({
    limit: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['10'] })
      .exactOptional(),
    fields: z
      .string()
      .meta({ examples: ['id'] })
      .exactOptional(),
  }),
})

export const putIndexesBooksDocumentsHandler = defineHandler({
  query: z.object({
    primaryKey: z
      .string()
      .meta({ examples: ['id'] })
      .exactOptional(),
  }),
  json: z
    .array(
      z.object({
        author: z
          .string()
          .meta({ examples: ['J. Austen'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['1813'] })
          .exactOptional(),
        id: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    )
    .meta({ examples: [[{ author: 'J. Austen', date: '1813', id: 2 }]] }),
})

export const postIndexesBooksDocumentsHandler = defineHandler({
  query: z.object({
    primaryKey: z
      .string()
      .meta({ examples: ['id'] })
      .exactOptional(),
  }),
  json: z
    .array(
      z.object({
        author: z
          .string()
          .meta({ examples: ['Jane Austen'] })
          .exactOptional(),
        genre: z
          .string()
          .meta({ examples: ['romance'] })
          .exactOptional(),
        id: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
        price: z
          .number()
          .meta({ examples: [3.5] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Pride and Prejudice'] })
          .exactOptional(),
      }),
    )
    .meta({
      examples: [
        [
          {
            author: 'Jane Austen',
            genre: 'romance',
            id: 2,
            price: 3.5,
            title: 'Pride and Prejudice',
          },
          {
            author: 'Antoine de Saint-Exupéry',
            genre: 'adventure',
            id: 456,
            price: 10,
            title: 'Le Petit Prince',
          },
          {
            author: 'Lewis Carroll',
            genre: 'fantasy',
            id: 1,
            price: 25.99,
            title: 'Alice In Wonderland',
          },
          { author: 'J. R. R. Tolkien', genre: 'fantasy', id: 1344, title: 'The Hobbit' },
          {
            author: 'J. K. Rowling',
            genre: 'fantasy',
            id: 4,
            title: 'Harry Potter and the Half-Blood Prince',
          },
          { author: 'Douglas Adams', id: 42, title: "The Hitchhiker's Guide to the Galaxy" },
        ],
      ],
    }),
})

export const deleteIndexesBooksDocumentsHandler = defineHandler({})

export const deleteIndexesBooksDocuments1Handler = defineHandler({})

export const getIndexesBooksDocuments2Handler = defineHandler({
  query: z.object({
    fields: z
      .string()
      .meta({ examples: ['id'] })
      .exactOptional(),
  }),
})

export const postIndexesBooksDocumentsDeleteBatchHandler = defineHandler({
  json: z.array(z.number().meta({ examples: [1] })).meta({ examples: [[1, 2]] }),
})

export const getIndexesBooksSearchHandler = defineHandler({
  query: z.object({
    q: z
      .string()
      .meta({ examples: ['prinec'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    attributesToRetrieve: z
      .string()
      .meta({ examples: ['title,author'] })
      .exactOptional(),
    attributesToCrop: z
      .string()
      .meta({ examples: ['title'] })
      .exactOptional(),
    attributesToHighlight: z
      .string()
      .meta({ examples: ['*'] })
      .exactOptional(),
    cropLength: z
      .string()
      .meta({ examples: ['5'] })
      .exactOptional(),
    cropMarker: z
      .string()
      .meta({ examples: ['[...]'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['genre="fantasy"'] })
      .exactOptional(),
    showMatchesPosition: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    facets: z
      .string()
      .meta({ examples: ['genre'] })
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['price'] })
      .exactOptional(),
    highlightPreTag: z
      .string()
      .meta({ examples: ['<mark>'] })
      .exactOptional(),
    highlightPostTag: z
      .string()
      .meta({ examples: ['</mark>'] })
      .exactOptional(),
    matchingStrategy: z
      .string()
      .meta({ examples: ['all'] })
      .exactOptional(),
    page: z
      .string()
      .meta({ examples: ['2'] })
      .exactOptional(),
    hitsPerPage: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
  }),
})

export const postIndexesBooksSearchHandler = defineHandler({
  json: z.object({
    attributesToHighlight: z
      .array(z.string().meta({ examples: ['title'] }))
      .meta({ examples: [['title']] })
      .exactOptional(),
    q: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
  }),
})

export const getIndexesBooksSettingsHandler = defineHandler({})

export const deleteIndexesBooksSettingsHandler = defineHandler({})

export const patchIndexesBooksSettingsHandler = defineHandler({
  json: z.object({
    displayedAttributes: z
      .array(z.string().meta({ examples: ['title'] }))
      .meta({ examples: [['title', 'author', 'genre', 'price']] })
      .exactOptional(),
    filterableAttributes: z
      .array(z.string().meta({ examples: ['genre'] }))
      .meta({ examples: [['genre', 'price']] })
      .exactOptional(),
    searchableAttributes: z
      .array(z.string().meta({ examples: ['title'] }))
      .meta({ examples: [['title', 'author']] })
      .exactOptional(),
    sortableAttributes: z
      .array(z.string().meta({ examples: ['price'] }))
      .meta({ examples: [['price']] })
      .exactOptional(),
    stopWords: z
      .array(z.string().meta({ examples: ['of'] }))
      .meta({ examples: [['of', 'the']] })
      .exactOptional(),
  }),
})

export const getIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({
  json: z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title']] }),
})

export const deleteIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const putIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const deleteIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const getIndexesBooksSettingsFacetingHandler = defineHandler({})

export const deleteIndexesBooksSettingsFacetingHandler = defineHandler({})

export const patchIndexesBooksSettingsFacetingHandler = defineHandler({
  json: z.object({
    maxValuesPerFacet: z
      .number()
      .meta({ examples: [3000] })
      .exactOptional(),
  }),
})

export const getIndexesBooksSettingsFilterableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsFilterableAttributesHandler = defineHandler({
  json: z.array(z.string().meta({ examples: ['genre'] })).meta({ examples: [['genre']] }),
})

export const deleteIndexesBooksSettingsFilterableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsPaginationHandler = defineHandler({})

export const deleteIndexesBooksSettingsPaginationHandler = defineHandler({})

export const patchIndexesBooksSettingsPaginationHandler = defineHandler({
  json: z.object({
    maxTotalHits: z
      .number()
      .meta({ examples: [2000] })
      .exactOptional(),
  }),
})

export const getIndexesBooksSettingsRankingRulesHandler = defineHandler({})

export const putIndexesBooksSettingsRankingRulesHandler = defineHandler({
  json: z.array(z.string().meta({ examples: ['typo'] })).meta({ examples: [['typo']] }),
})

export const deleteIndexesBooksSettingsRankingRulesHandler = defineHandler({})

export const getIndexesBooksSettingsSearchableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsSearchableAttributesHandler = defineHandler({
  json: z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title', 'author']] }),
})

export const deleteIndexesBooksSettingsSearchableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsSortableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsSortableAttributesHandler = defineHandler({
  json: z.array(z.string().meta({ examples: ['price'] })).meta({ examples: [['price']] }),
})

export const deleteIndexesBooksSettingsSortableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsStopWordsHandler = defineHandler({
  json: z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the']] }),
})

export const putIndexesBooksSettingsStopWordsHandler = defineHandler({
  json: z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the', 'of']] }),
})

export const deleteIndexesBooksSettingsStopWordsHandler = defineHandler({})

export const getIndexesBooksSettingsSynonymsHandler = defineHandler({})

export const putIndexesBooksSettingsSynonymsHandler = defineHandler({
  json: z.object({
    'harry potter': z
      .array(z.string().meta({ examples: ['hp'] }))
      .meta({ examples: [['hp']] })
      .exactOptional(),
    hp: z
      .array(z.string().meta({ examples: ['harry potter'] }))
      .meta({ examples: [['harry potter']] })
      .exactOptional(),
  }),
})

export const deleteIndexesBooksSettingsSynonymsHandler = defineHandler({})

export const getIndexesBooksSettingsTypoToleranceHandler = defineHandler({})

export const deleteIndexesBooksSettingsTypoToleranceHandler = defineHandler({})

export const patchIndexesBooksSettingsTypoToleranceHandler = defineHandler({
  json: z.object({
    disableOnAttributes: z
      .array(z.string().meta({ examples: ['genre'] }))
      .meta({ examples: [['genre']] })
      .exactOptional(),
    disableOnWords: z
      .array(z.string().meta({ examples: ['Prince'] }))
      .meta({ examples: [['Prince']] })
      .exactOptional(),
    minWordSizeForTypos: z
      .object({
        oneTypo: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
        twoTypos: z
          .number()
          .meta({ examples: [11] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getIndexesBooksStatsHandler = defineHandler({})

export const postIndexesSwapIndexesHandler = defineHandler({
  json: z
    .array(
      z.object({
        indexes: z
          .array(z.string().meta({ examples: ['books'] }))
          .meta({ examples: [['books', 'books_temp']] })
          .exactOptional(),
      }),
    )
    .meta({ examples: [[{ indexes: ['books', 'books_temp'] }]] }),
})

export const getKeysHandler = defineHandler({
  query: z.object({
    offset: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['10'] })
      .exactOptional(),
  }),
})

export const postKeysHandler = defineHandler({
  json: z.object({
    actions: z
      .array(z.string().meta({ examples: ['documents.add'] }))
      .meta({ examples: [['documents.add', 'documents.delete']] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Key to add and delete documents, in `books` index.'] })
      .exactOptional(),
    expiresAt: z
      .any()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    indexes: z
      .array(z.string().meta({ examples: ['books'] }))
      .meta({ examples: [['books']] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['docs-key'] })
      .exactOptional(),
  }),
})

export const getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705Handler =
  defineHandler({})

export const deleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bHandler =
  defineHandler({})

export const patchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddHandler =
  defineHandler({
    json: z.object({
      description: z
        .string()
        .meta({
          examples: [
            'Key to add and delete documents, but also to create indexes, in `book` index.',
          ],
        })
        .exactOptional(),
    }),
  })

export const getStatsHandler = defineHandler({})

export const getTasksHandler = defineHandler({
  query: z.object({
    uids: z
      .string()
      .meta({ examples: ['3'] })
      .exactOptional(),
    indexUids: z
      .string()
      .meta({ examples: ['books'] })
      .exactOptional(),
    types: z
      .string()
      .meta({ examples: ['documentAdditionOrUpdate'] })
      .exactOptional(),
    statuses: z
      .string()
      .meta({ examples: ['failed'] })
      .exactOptional(),
    beforeEnqueuedAt: z.string().exactOptional(),
    afterEnqueuedAt: z.string().exactOptional(),
    beforeStartedAt: z.string().exactOptional(),
    afterStartedAt: z.string().exactOptional(),
    beforeFinishedAt: z.string().exactOptional(),
    afterFinishedAt: z.string().exactOptional(),
    canceledBy: z.string().exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['2'] })
      .exactOptional(),
    from: z
      .string()
      .meta({ examples: ['10'] })
      .exactOptional(),
  }),
})

export const deleteTasksHandler = defineHandler({
  query: z.object({
    uids: z.string().exactOptional(),
    indexUids: z
      .string()
      .meta({ examples: ['books'] })
      .exactOptional(),
    types: z
      .string()
      .meta({ examples: ['documentAdditionOrUpdate'] })
      .exactOptional(),
    statuses: z
      .string()
      .meta({ examples: ['failed'] })
      .exactOptional(),
    beforeEnqueuedAt: z.string().exactOptional(),
    afterEnqueuedAt: z.string().exactOptional(),
    beforeStartedAt: z.string().exactOptional(),
    afterStartedAt: z.string().exactOptional(),
    beforeFinishedAt: z.string().exactOptional(),
    afterFinishedAt: z.string().exactOptional(),
    canceledBy: z.string().exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['2'] })
      .exactOptional(),
    from: z
      .string()
      .meta({ examples: ['10'] })
      .exactOptional(),
  }),
})

export const getTasks0Handler = defineHandler({})

export const postTasksCancelHandler = defineHandler({
  query: z.object({
    uids: z.string().exactOptional(),
    indexUids: z
      .string()
      .meta({ examples: ['books'] })
      .exactOptional(),
    types: z
      .string()
      .meta({ examples: ['documentAdditionOrUpdate'] })
      .exactOptional(),
    statuses: z
      .string()
      .meta({ examples: ['failed'] })
      .exactOptional(),
    beforeEnqueuedAt: z.string().exactOptional(),
    afterEnqueuedAt: z.string().exactOptional(),
    beforeStartedAt: z.string().exactOptional(),
    afterStartedAt: z.string().exactOptional(),
    beforeFinishedAt: z.string().exactOptional(),
    afterFinishedAt: z.string().exactOptional(),
    canceledBy: z.string().exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['2'] })
      .exactOptional(),
    from: z
      .string()
      .meta({ examples: ['10'] })
      .exactOptional(),
  }),
})

export const getVersionHandler = defineHandler({})

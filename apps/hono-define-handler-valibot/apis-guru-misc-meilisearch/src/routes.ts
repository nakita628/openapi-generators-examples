import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postDumpsHandler = defineHandler({})

export const getHealthHandler = defineHandler({})

export const getIndexesHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
    }),
  ),
})

export const postIndexesHandler = defineHandler({
  json: v.partial(
    v.object({
      primaryKey: v.pipe(v.string(), v.metadata({ examples: ['number'] })),
      uid: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
    }),
  ),
})

export const getIndexesBooksHandler = defineHandler({})

export const deleteIndexesBooksHandler = defineHandler({})

export const patchIndexesBooksHandler = defineHandler({
  json: v.partial(
    v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['title'] })) }),
  ),
})

export const getIndexesBooksDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      offset: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
      fields: v.pipe(v.string(), v.metadata({ examples: ['id'] })),
    }),
  ),
})

export const putIndexesBooksDocumentsHandler = defineHandler({
  query: v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
  json: v.pipe(
    v.array(
      v.partial(
        v.object({
          author: v.pipe(v.string(), v.metadata({ examples: ['J. Austen'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['1813'] })),
          id: v.pipe(v.number(), v.metadata({ examples: [2] })),
        }),
      ),
    ),
    v.metadata({ examples: [[{ author: 'J. Austen', date: '1813', id: 2 }]] }),
  ),
})

export const postIndexesBooksDocumentsHandler = defineHandler({
  query: v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
  json: v.pipe(
    v.array(
      v.partial(
        v.object({
          author: v.pipe(v.string(), v.metadata({ examples: ['Jane Austen'] })),
          genre: v.pipe(v.string(), v.metadata({ examples: ['romance'] })),
          id: v.pipe(v.number(), v.metadata({ examples: [2] })),
          price: v.pipe(v.number(), v.metadata({ examples: [3.5] })),
          title: v.pipe(v.string(), v.metadata({ examples: ['Pride and Prejudice'] })),
        }),
      ),
    ),
    v.metadata({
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
  ),
})

export const deleteIndexesBooksDocumentsHandler = defineHandler({})

export const deleteIndexesBooksDocuments1Handler = defineHandler({})

export const getIndexesBooksDocuments2Handler = defineHandler({
  query: v.partial(v.object({ fields: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
})

export const postIndexesBooksDocumentsDeleteBatchHandler = defineHandler({
  json: v.pipe(
    v.array(v.pipe(v.number(), v.metadata({ examples: [1] }))),
    v.metadata({ examples: [[1, 2]] }),
  ),
})

export const getIndexesBooksSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      q: v.pipe(v.string(), v.metadata({ examples: ['prinec'] })),
      offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      attributesToRetrieve: v.pipe(v.string(), v.metadata({ examples: ['title,author'] })),
      attributesToCrop: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
      attributesToHighlight: v.pipe(v.string(), v.metadata({ examples: ['*'] })),
      cropLength: v.pipe(v.string(), v.metadata({ examples: ['5'] })),
      cropMarker: v.pipe(v.string(), v.metadata({ examples: ['[...]'] })),
      filter: v.pipe(v.string(), v.metadata({ examples: ['genre="fantasy"'] })),
      showMatchesPosition: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      facets: v.pipe(v.string(), v.metadata({ examples: ['genre'] })),
      sort: v.pipe(v.string(), v.metadata({ examples: ['price'] })),
      highlightPreTag: v.pipe(v.string(), v.metadata({ examples: ['<mark>'] })),
      highlightPostTag: v.pipe(v.string(), v.metadata({ examples: ['</mark>'] })),
      matchingStrategy: v.pipe(v.string(), v.metadata({ examples: ['all'] })),
      page: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      hitsPerPage: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
    }),
  ),
})

export const postIndexesBooksSearchHandler = defineHandler({
  json: v.partial(
    v.object({
      attributesToHighlight: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title']] }),
      ),
      q: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})

export const getIndexesBooksSettingsHandler = defineHandler({})

export const deleteIndexesBooksSettingsHandler = defineHandler({})

export const patchIndexesBooksSettingsHandler = defineHandler({
  json: v.partial(
    v.object({
      displayedAttributes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title', 'author', 'genre', 'price']] }),
      ),
      filterableAttributes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
        v.metadata({ examples: [['genre', 'price']] }),
      ),
      searchableAttributes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title', 'author']] }),
      ),
      sortableAttributes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
        v.metadata({ examples: [['price']] }),
      ),
      stopWords: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['of'] }))),
        v.metadata({ examples: [['of', 'the']] }),
      ),
    }),
  ),
})

export const getIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({
  json: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
    v.metadata({ examples: [['title']] }),
  ),
})

export const deleteIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const putIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const deleteIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const getIndexesBooksSettingsFacetingHandler = defineHandler({})

export const deleteIndexesBooksSettingsFacetingHandler = defineHandler({})

export const patchIndexesBooksSettingsFacetingHandler = defineHandler({
  json: v.partial(
    v.object({ maxValuesPerFacet: v.pipe(v.number(), v.metadata({ examples: [3000] })) }),
  ),
})

export const getIndexesBooksSettingsFilterableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsFilterableAttributesHandler = defineHandler({
  json: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
    v.metadata({ examples: [['genre']] }),
  ),
})

export const deleteIndexesBooksSettingsFilterableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsPaginationHandler = defineHandler({})

export const deleteIndexesBooksSettingsPaginationHandler = defineHandler({})

export const patchIndexesBooksSettingsPaginationHandler = defineHandler({
  json: v.partial(v.object({ maxTotalHits: v.pipe(v.number(), v.metadata({ examples: [2000] })) })),
})

export const getIndexesBooksSettingsRankingRulesHandler = defineHandler({})

export const putIndexesBooksSettingsRankingRulesHandler = defineHandler({
  json: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['typo'] }))),
    v.metadata({ examples: [['typo']] }),
  ),
})

export const deleteIndexesBooksSettingsRankingRulesHandler = defineHandler({})

export const getIndexesBooksSettingsSearchableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsSearchableAttributesHandler = defineHandler({
  json: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
    v.metadata({ examples: [['title', 'author']] }),
  ),
})

export const deleteIndexesBooksSettingsSearchableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsSortableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsSortableAttributesHandler = defineHandler({
  json: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
    v.metadata({ examples: [['price']] }),
  ),
})

export const deleteIndexesBooksSettingsSortableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsStopWordsHandler = defineHandler({
  json: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
    v.metadata({ examples: [['the']] }),
  ),
})

export const putIndexesBooksSettingsStopWordsHandler = defineHandler({
  json: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
    v.metadata({ examples: [['the', 'of']] }),
  ),
})

export const deleteIndexesBooksSettingsStopWordsHandler = defineHandler({})

export const getIndexesBooksSettingsSynonymsHandler = defineHandler({})

export const putIndexesBooksSettingsSynonymsHandler = defineHandler({
  json: v.partial(
    v.object({
      'harry potter': v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['hp'] }))),
        v.metadata({ examples: [['hp']] }),
      ),
      hp: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['harry potter'] }))),
        v.metadata({ examples: [['harry potter']] }),
      ),
    }),
  ),
})

export const deleteIndexesBooksSettingsSynonymsHandler = defineHandler({})

export const getIndexesBooksSettingsTypoToleranceHandler = defineHandler({})

export const deleteIndexesBooksSettingsTypoToleranceHandler = defineHandler({})

export const patchIndexesBooksSettingsTypoToleranceHandler = defineHandler({
  json: v.partial(
    v.object({
      disableOnAttributes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
        v.metadata({ examples: [['genre']] }),
      ),
      disableOnWords: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['Prince'] }))),
        v.metadata({ examples: [['Prince']] }),
      ),
      minWordSizeForTypos: v.partial(
        v.object({
          oneTypo: v.pipe(v.number(), v.metadata({ examples: [2] })),
          twoTypos: v.pipe(v.number(), v.metadata({ examples: [11] })),
        }),
      ),
    }),
  ),
})

export const getIndexesBooksStatsHandler = defineHandler({})

export const postIndexesSwapIndexesHandler = defineHandler({
  json: v.pipe(
    v.array(
      v.partial(
        v.object({
          indexes: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
            v.metadata({ examples: [['books', 'books_temp']] }),
          ),
        }),
      ),
    ),
    v.metadata({ examples: [[{ indexes: ['books', 'books_temp'] }]] }),
  ),
})

export const getKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
    }),
  ),
})

export const postKeysHandler = defineHandler({
  json: v.partial(
    v.object({
      actions: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['documents.add'] }))),
        v.metadata({ examples: [['documents.add', 'documents.delete']] }),
      ),
      description: v.pipe(
        v.string(),
        v.metadata({ examples: ['Key to add and delete documents, in `books` index.'] }),
      ),
      expiresAt: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
      indexes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
        v.metadata({ examples: [['books']] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['docs-key'] })),
    }),
  ),
})

export const getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705Handler =
  defineHandler({})

export const deleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bHandler =
  defineHandler({})

export const patchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddHandler =
  defineHandler({
    json: v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Key to add and delete documents, but also to create indexes, in `book` index.',
            ],
          }),
        ),
      }),
    ),
  })

export const getStatsHandler = defineHandler({})

export const getTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      uids: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
      indexUids: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
      types: v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
      statuses: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
      beforeEnqueuedAt: v.string(),
      afterEnqueuedAt: v.string(),
      beforeStartedAt: v.string(),
      afterStartedAt: v.string(),
      beforeFinishedAt: v.string(),
      afterFinishedAt: v.string(),
      canceledBy: v.string(),
      limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      from: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
    }),
  ),
})

export const deleteTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      uids: v.string(),
      indexUids: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
      types: v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
      statuses: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
      beforeEnqueuedAt: v.string(),
      afterEnqueuedAt: v.string(),
      beforeStartedAt: v.string(),
      afterStartedAt: v.string(),
      beforeFinishedAt: v.string(),
      afterFinishedAt: v.string(),
      canceledBy: v.string(),
      limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      from: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
    }),
  ),
})

export const getTasks0Handler = defineHandler({})

export const postTasksCancelHandler = defineHandler({
  query: v.partial(
    v.object({
      uids: v.string(),
      indexUids: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
      types: v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
      statuses: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
      beforeEnqueuedAt: v.string(),
      afterEnqueuedAt: v.string(),
      beforeStartedAt: v.string(),
      afterStartedAt: v.string(),
      beforeFinishedAt: v.string(),
      afterFinishedAt: v.string(),
      canceledBy: v.string(),
      limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      from: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
    }),
  ),
})

export const getVersionHandler = defineHandler({})

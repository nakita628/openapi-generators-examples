import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postDumpsHandler = defineHandler({})

export const getHealthHandler = defineHandler({})

export const getIndexesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
    }),
  ),
})

export const postIndexesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['number'] })),
      uid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
    }),
  ),
})

export const getIndexesBooksHandler = defineHandler({})

export const deleteIndexesBooksHandler = defineHandler({})

export const patchIndexesBooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['title'] })),
    }),
  ),
})

export const getIndexesBooksDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
      fields: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
    }),
  ),
})

export const putIndexesBooksDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['J. Austen'] })),
        date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1813'] })),
        id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
      }),
    ).annotate({ jsonSchemaExamples: [[{ author: 'J. Austen', date: '1813', id: 2 }]] }),
  ),
})

export const postIndexesBooksDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane Austen'] })),
        genre: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['romance'] })),
        id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
        price: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [3.5] })),
        title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Pride and Prejudice'] }),
        ),
      }),
    ).annotate({
      jsonSchemaExamples: [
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
    }),
  ),
})

export const postIndexesBooksDocumentsDeleteBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [1] })).annotate({
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
})

export const getIndexesBooksSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['prinec'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      attributesToRetrieve: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['title,author'] }),
      ),
      attributesToCrop: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['title'] }),
      ),
      attributesToHighlight: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['*'] }),
      ),
      cropLength: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5'] })),
      cropMarker: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['[...]'] })),
      filter: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['genre="fantasy"'] }),
      ),
      showMatchesPosition: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
      ),
      facets: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['price'] })),
      highlightPreTag: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<mark>'] }),
      ),
      highlightPostTag: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['</mark>'] }),
      ),
      matchingStrategy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['all'] })),
      page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
      hitsPerPage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
    }),
  ),
})

export const postIndexesBooksSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      attributesToHighlight: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
          jsonSchemaExamples: [['title']],
        }),
      ),
      q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
    }),
  ),
})

export const getIndexesBooksSettingsHandler = defineHandler({})

export const deleteIndexesBooksSettingsHandler = defineHandler({})

export const patchIndexesBooksSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      displayedAttributes: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
          jsonSchemaExamples: [['title', 'author', 'genre', 'price']],
        }),
      ),
      filterableAttributes: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })).annotate({
          jsonSchemaExamples: [['genre', 'price']],
        }),
      ),
      searchableAttributes: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
          jsonSchemaExamples: [['title', 'author']],
        }),
      ),
      sortableAttributes: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['price'] })).annotate({
          jsonSchemaExamples: [['price']],
        }),
      ),
      stopWords: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['of'] })).annotate({
          jsonSchemaExamples: [['of', 'the']],
        }),
      ),
    }),
  ),
})

export const getIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
      jsonSchemaExamples: [['title']],
    }),
  ),
})

export const deleteIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const putIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const deleteIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const getIndexesBooksSettingsFacetingHandler = defineHandler({})

export const deleteIndexesBooksSettingsFacetingHandler = defineHandler({})

export const patchIndexesBooksSettingsFacetingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxValuesPerFacet: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [3000] })),
    }),
  ),
})

export const getIndexesBooksSettingsFilterableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsFilterableAttributesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })).annotate({
      jsonSchemaExamples: [['genre']],
    }),
  ),
})

export const deleteIndexesBooksSettingsFilterableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsPaginationHandler = defineHandler({})

export const deleteIndexesBooksSettingsPaginationHandler = defineHandler({})

export const patchIndexesBooksSettingsPaginationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxTotalHits: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2000] })),
    }),
  ),
})

export const getIndexesBooksSettingsRankingRulesHandler = defineHandler({})

export const putIndexesBooksSettingsRankingRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['typo'] })).annotate({
      jsonSchemaExamples: [['typo']],
    }),
  ),
})

export const deleteIndexesBooksSettingsRankingRulesHandler = defineHandler({})

export const getIndexesBooksSettingsSearchableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsSearchableAttributesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
      jsonSchemaExamples: [['title', 'author']],
    }),
  ),
})

export const deleteIndexesBooksSettingsSearchableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsSortableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsSortableAttributesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['price'] })).annotate({
      jsonSchemaExamples: [['price']],
    }),
  ),
})

export const deleteIndexesBooksSettingsSortableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsStopWordsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['the'] })).annotate({
      jsonSchemaExamples: [['the']],
    }),
  ),
})

export const putIndexesBooksSettingsStopWordsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['the'] })).annotate({
      jsonSchemaExamples: [['the', 'of']],
    }),
  ),
})

export const deleteIndexesBooksSettingsStopWordsHandler = defineHandler({})

export const getIndexesBooksSettingsSynonymsHandler = defineHandler({})

export const putIndexesBooksSettingsSynonymsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'harry potter': Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['hp'] })).annotate({
          jsonSchemaExamples: [['hp']],
        }),
      ),
      hp: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['harry potter'] })).annotate({
          jsonSchemaExamples: [['harry potter']],
        }),
      ),
    }),
  ),
})

export const deleteIndexesBooksSettingsSynonymsHandler = defineHandler({})

export const getIndexesBooksSettingsTypoToleranceHandler = defineHandler({})

export const deleteIndexesBooksSettingsTypoToleranceHandler = defineHandler({})

export const patchIndexesBooksSettingsTypoToleranceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      disableOnAttributes: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })).annotate({
          jsonSchemaExamples: [['genre']],
        }),
      ),
      disableOnWords: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Prince'] })).annotate({
          jsonSchemaExamples: [['Prince']],
        }),
      ),
      minWordSizeForTypos: Schema.optionalKey(
        Schema.Struct({
          oneTypo: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          twoTypos: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [11] })),
        }),
      ),
    }),
  ),
})

export const getIndexesBooksStatsHandler = defineHandler({})

export const postIndexesSwapIndexesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        indexes: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['books'] })).annotate({
            jsonSchemaExamples: [['books', 'books_temp']],
          }),
        ),
      }),
    ).annotate({ jsonSchemaExamples: [[{ indexes: ['books', 'books_temp'] }]] }),
  ),
})

export const getKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
    }),
  ),
})

export const postKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['documents.add'] })).annotate({
          jsonSchemaExamples: [['documents.add', 'documents.delete']],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Key to add and delete documents, in `books` index.'],
        }),
      ),
      expiresAt: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
      ),
      indexes: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['books'] })).annotate({
          jsonSchemaExamples: [['books']],
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['docs-key'] })),
    }),
  ),
})

export const getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705Handler =
  defineHandler({})

export const deleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bHandler =
  defineHandler({})

export const patchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddHandler =
  defineHandler({
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'Key to add and delete documents, but also to create indexes, in `book` index.',
            ],
          }),
        ),
      }),
    ),
  })

export const getStatsHandler = defineHandler({})

export const getTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
      indexUids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
      types: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['documentAdditionOrUpdate'] }),
      ),
      statuses: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['failed'] })),
      beforeEnqueuedAt: Schema.optionalKey(Schema.String),
      afterEnqueuedAt: Schema.optionalKey(Schema.String),
      beforeStartedAt: Schema.optionalKey(Schema.String),
      afterStartedAt: Schema.optionalKey(Schema.String),
      beforeFinishedAt: Schema.optionalKey(Schema.String),
      afterFinishedAt: Schema.optionalKey(Schema.String),
      canceledBy: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
      from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
    }),
  ),
})

export const deleteTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uids: Schema.optionalKey(Schema.String),
      indexUids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
      types: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['documentAdditionOrUpdate'] }),
      ),
      statuses: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['failed'] })),
      beforeEnqueuedAt: Schema.optionalKey(Schema.String),
      afterEnqueuedAt: Schema.optionalKey(Schema.String),
      beforeStartedAt: Schema.optionalKey(Schema.String),
      afterStartedAt: Schema.optionalKey(Schema.String),
      beforeFinishedAt: Schema.optionalKey(Schema.String),
      afterFinishedAt: Schema.optionalKey(Schema.String),
      canceledBy: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
      from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
    }),
  ),
})

export const getTasks0Handler = defineHandler({})

export const postTasksCancelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uids: Schema.optionalKey(Schema.String),
      indexUids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
      types: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['documentAdditionOrUpdate'] }),
      ),
      statuses: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['failed'] })),
      beforeEnqueuedAt: Schema.optionalKey(Schema.String),
      afterEnqueuedAt: Schema.optionalKey(Schema.String),
      beforeStartedAt: Schema.optionalKey(Schema.String),
      afterStartedAt: Schema.optionalKey(Schema.String),
      beforeFinishedAt: Schema.optionalKey(Schema.String),
      afterFinishedAt: Schema.optionalKey(Schema.String),
      canceledBy: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
      from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
    }),
  ),
})

export const getVersionHandler = defineHandler({})

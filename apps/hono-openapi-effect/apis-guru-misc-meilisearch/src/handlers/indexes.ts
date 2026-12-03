import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    describeRoute({
      description: 'Get indexes',
      operationId: 'getIndexes',
      responses: { '200': { description: '' } },
      summary: 'Get indexes',
      tags: ['Indexes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes',
    describeRoute({
      description: 'Create index with primary key',
      operationId: 'createIndexWithPrimaryKey',
      responses: { '200': { description: '' } },
      summary: 'Create index with primary key',
      tags: ['Indexes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['number'] }),
          ),
          uid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books',
    describeRoute({
      description: 'Show index',
      operationId: 'showIndex',
      responses: { '200': { description: '' } },
      summary: 'Show index',
      tags: ['Indexes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books',
    describeRoute({
      description: 'Delete an index',
      operationId: 'deleteAnIndex',
      responses: { '200': { description: '' } },
      summary: 'Delete an index',
      tags: ['Indexes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/books',
    describeRoute({
      description:
        'Can only change the document identifier if it has not already been added before.',
      operationId: 'udpateIndex',
      responses: { '200': { description: '' } },
      summary: 'Udpate index ',
      tags: ['Indexes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['title'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/documents',
    describeRoute({
      description: 'Get documents',
      operationId: 'getDocuments',
      responses: { '200': { description: '' } },
      summary: 'Get documents',
      tags: ['Documents'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          fields: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/documents',
    describeRoute({
      description: 'Add or update documents',
      operationId: 'addOrUpdateDocuments',
      responses: { '200': { description: '' } },
      summary: 'Add or update documents',
      tags: ['Documents'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['J. Austen'] }),
            ),
            date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1813'] })),
            id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          }),
        ).annotate({ jsonSchemaExamples: [[{ author: 'J. Austen', date: '1813', id: 2 }]] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/documents',
    describeRoute({
      description: 'Add or replace documents',
      operationId: 'addOrReplaceDocuments',
      responses: { '200': { description: '' } },
      summary: 'Add or replace documents',
      tags: ['Documents'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Jane Austen'] }),
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/documents',
    describeRoute({
      description: 'Delete all documents',
      operationId: 'deleteAllDocuments',
      responses: { '200': { description: '' } },
      summary: 'Delete all documents',
      tags: ['Documents'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/documents/1',
    describeRoute({
      description: 'Delete one document',
      operationId: 'deleteOneDocument',
      responses: { '200': { description: '' } },
      summary: 'Delete one document',
      tags: ['Documents'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/documents/2',
    describeRoute({
      description: 'Get one document',
      operationId: 'getOneDocument',
      responses: { '200': { description: '' } },
      summary: 'Get one document',
      tags: ['Documents'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/documents/delete-batch',
    describeRoute({
      description: 'Delete documents',
      operationId: 'deleteDocuments',
      responses: { '200': { description: '' } },
      summary: 'Delete documents',
      tags: ['Documents'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [1] })).annotate({
          jsonSchemaExamples: [[1, 2]],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/search',
    describeRoute({
      description: 'Search in index',
      operationId: 'searchInIndex',
      responses: { '200': { description: '' } },
      summary: 'Search in index',
      tags: ['Search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          matchingStrategy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['all'] }),
          ),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
          hitsPerPage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/search',
    describeRoute({
      description: 'Search in index',
      operationId: 'searchInIndex1',
      responses: { '200': { description: '' } },
      summary: 'Search in index',
      tags: ['Search'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributesToHighlight: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
              jsonSchemaExamples: [['title']],
            }),
          ),
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings',
    describeRoute({
      description: 'Get all settings',
      operationId: 'getAllSettings',
      responses: { '200': { description: '' } },
      summary: 'Get all settings',
      tags: ['Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings',
    describeRoute({
      description: 'Reset all settings',
      operationId: 'resetAllSettings',
      responses: { '200': { description: '' } },
      summary: 'Reset all settings',
      tags: ['Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/books/settings',
    describeRoute({
      description: 'Update settings',
      operationId: 'updateSettings',
      responses: { '200': { description: '' } },
      summary: 'Update settings',
      tags: ['Settings'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/displayed-attributes',
    describeRoute({
      description: 'Get displayed attributes',
      operationId: 'getDisplayedAttributes',
      responses: { '200': { description: '' } },
      summary: 'Get displayed attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/displayed-attributes',
    describeRoute({
      description: 'Update displayed attributes',
      operationId: 'updateDisplayedAttributes',
      responses: { '200': { description: '' } },
      summary: 'Update displayed attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
          jsonSchemaExamples: [['title']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/displayed-attributes',
    describeRoute({
      description: 'Reset displayed attributes',
      operationId: 'resetDisplayedAttributes',
      responses: { '200': { description: '' } },
      summary: 'Reset displayed attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/distinct-attribute',
    describeRoute({
      description: 'Get distinct attribute',
      operationId: 'getDistinctAttribute',
      responses: { '200': { description: '' } },
      summary: 'Get distinct attribute',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/distinct-attribute',
    describeRoute({
      description: 'Update distinct attribute',
      operationId: 'updateDistinctAttribute',
      responses: { '200': { description: '' } },
      summary: 'Update distinct attribute',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/distinct-attribute',
    describeRoute({
      description: 'Reset distinct attribute',
      operationId: 'resetDistinctAttribute',
      responses: { '200': { description: '' } },
      summary: 'Reset distinct attribute',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/faceting',
    describeRoute({
      description: 'Get faceting',
      operationId: 'getFaceting',
      responses: { '200': { description: '' } },
      summary: 'Get faceting',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/faceting',
    describeRoute({
      description: 'Reset faceting',
      operationId: 'resetFaceting',
      responses: { '200': { description: '' } },
      summary: 'Reset faceting',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/books/settings/faceting',
    describeRoute({
      description: 'Update faceting',
      operationId: 'updateFaceting',
      responses: { '200': { description: '' } },
      summary: 'Update faceting',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxValuesPerFacet: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [3000] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/filterable-attributes',
    describeRoute({
      description: 'Get filterable attributes',
      operationId: 'getFilterableAttributes',
      responses: { '200': { description: '' } },
      summary: 'Get filterable attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/filterable-attributes',
    describeRoute({
      description: 'Update filterable attributes',
      operationId: 'updateFilterableAttributes',
      responses: { '200': { description: '' } },
      summary: 'Update filterable attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })).annotate({
          jsonSchemaExamples: [['genre']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/filterable-attributes',
    describeRoute({
      description: 'Reset filterable attributes',
      operationId: 'resetFilterableAttributes',
      responses: { '200': { description: '' } },
      summary: 'Reset filterable attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/pagination',
    describeRoute({
      description: 'Get pagination',
      operationId: 'getPagination',
      responses: { '200': { description: '' } },
      summary: 'Get pagination',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/pagination',
    describeRoute({
      description: 'Reset pagination',
      operationId: 'resetPagination',
      responses: { '200': { description: '' } },
      summary: 'Reset pagination',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/books/settings/pagination',
    describeRoute({
      description: 'Update pagination',
      operationId: 'updatePagination',
      responses: { '200': { description: '' } },
      summary: 'Update pagination',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxTotalHits: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2000] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/ranking-rules',
    describeRoute({
      description: 'Get ranking rules',
      operationId: 'getRankingRules',
      responses: { '200': { description: '' } },
      summary: 'Get ranking rules',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/ranking-rules',
    describeRoute({
      description: 'Update ranking rules',
      operationId: 'updateRankingRules',
      responses: { '200': { description: '' } },
      summary: 'Update ranking rules',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['typo'] })).annotate({
          jsonSchemaExamples: [['typo']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/ranking-rules',
    describeRoute({
      description: 'Reset ranking rules',
      operationId: 'resetRankingRules',
      responses: { '200': { description: '' } },
      summary: 'Reset ranking rules',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/searchable-attributes',
    describeRoute({
      description: 'Get searchable attributes',
      operationId: 'getSearchableAttributes',
      responses: { '200': { description: '' } },
      summary: 'Get searchable attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/searchable-attributes',
    describeRoute({
      description: 'Update searchable attributes',
      operationId: 'updateSearchableAttributes',
      responses: { '200': { description: '' } },
      summary: 'Update searchable attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
          jsonSchemaExamples: [['title', 'author']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/searchable-attributes',
    describeRoute({
      description: 'Reset searchable attributes',
      operationId: 'resetSearchableAttributes',
      responses: { '200': { description: '' } },
      summary: 'Reset searchable attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/sortable-attributes',
    describeRoute({
      description: 'Get sortable attributes',
      operationId: 'getSortableAttributes',
      responses: { '200': { description: '' } },
      summary: 'Get sortable attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/sortable-attributes',
    describeRoute({
      description: 'Update sortable attributes',
      operationId: 'updateSortableAttributes',
      responses: { '200': { description: '' } },
      summary: 'Update sortable attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['price'] })).annotate({
          jsonSchemaExamples: [['price']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/sortable-attributes',
    describeRoute({
      description: 'Reset sortable attributes',
      operationId: 'resetSortableAttributes',
      responses: { '200': { description: '' } },
      summary: 'Reset sortable attributes',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/stop-words',
    describeRoute({
      description: 'Get stop-words',
      operationId: 'getStopWords',
      responses: { '200': { description: '' } },
      summary: 'Get stop-words',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['the'] })).annotate({
          jsonSchemaExamples: [['the']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/stop-words',
    describeRoute({
      description: 'Update stop-words',
      operationId: 'updateStopWords',
      responses: { '200': { description: '' } },
      summary: 'Update stop-words',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['the'] })).annotate({
          jsonSchemaExamples: [['the', 'of']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/stop-words',
    describeRoute({
      description: 'Reset stop-words',
      operationId: 'resetStopWords',
      responses: { '200': { description: '' } },
      summary: 'Reset stop-words',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/synonyms',
    describeRoute({
      description: 'Get synonyms',
      operationId: 'getSynonyms',
      responses: { '200': { description: '' } },
      summary: 'Get synonyms',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/synonyms',
    describeRoute({
      description: 'Update synonyms',
      operationId: 'updateSynonyms',
      responses: { '200': { description: '' } },
      summary: 'Update synonyms',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'harry potter': Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['hp'] })).annotate({
              jsonSchemaExamples: [['hp']],
            }),
          ),
          hp: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['harry potter'] })).annotate(
              { jsonSchemaExamples: [['harry potter']] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/synonyms',
    describeRoute({
      description: 'Reset synonyms',
      operationId: 'resetSynonyms',
      responses: { '200': { description: '' } },
      summary: 'Reset synonyms',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/settings/typo-tolerance',
    describeRoute({
      description: 'Get typo-tolerance',
      operationId: 'getTypoTolerance',
      responses: { '200': { description: '' } },
      summary: 'Get typo-tolerance',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/books/settings/typo-tolerance',
    describeRoute({
      description: 'Reset typo-tolerance',
      operationId: 'resetTypoTolerance',
      responses: { '200': { description: '' } },
      summary: 'Reset typo-tolerance',
      tags: ['Settings', 'Sub-routes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/books/settings/typo-tolerance',
    describeRoute({
      description: 'Update typo-tolerance',
      operationId: 'updateTypoTolerance',
      responses: { '200': { description: '' } },
      summary: 'Update typo-tolerance',
      tags: ['Settings', 'Sub-routes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/stats',
    describeRoute({
      description: 'Stats of an index',
      operationId: 'statsOfAnIndex',
      responses: { '200': { description: '' } },
      summary: 'Stats of an index',
      tags: ['Stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/swap-indexes',
    describeRoute({
      description: 'Swap indexes',
      operationId: 'swapIndexes',
      responses: { '200': { description: '' } },
      summary: 'Swap indexes',
      tags: ['Indexes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )

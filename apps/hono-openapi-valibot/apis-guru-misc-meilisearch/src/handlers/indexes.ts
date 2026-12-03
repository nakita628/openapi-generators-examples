import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.partial(
        v.object({
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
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
      v.partial(
        v.object({
          primaryKey: v.pipe(v.string(), v.metadata({ examples: ['number'] })),
          uid: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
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
      v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['title'] })) })),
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
      v.partial(
        v.object({
          limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          fields: v.pipe(v.string(), v.metadata({ examples: ['id'] })),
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
      v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
    ),
    validator(
      'json',
      v.pipe(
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
      v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
    ),
    validator(
      'json',
      v.pipe(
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
      v.partial(v.object({ fields: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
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
      v.pipe(
        v.array(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        v.metadata({ examples: [[1, 2]] }),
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
      v.partial(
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
      v.partial(
        v.object({
          attributesToHighlight: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
            v.metadata({ examples: [['title']] }),
          ),
          q: v.pipe(v.string(), v.metadata({ examples: [''] })),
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
      v.partial(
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title']] }),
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
      v.partial(
        v.object({ maxValuesPerFacet: v.pipe(v.number(), v.metadata({ examples: [3000] })) }),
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
        v.metadata({ examples: [['genre']] }),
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
      v.partial(v.object({ maxTotalHits: v.pipe(v.number(), v.metadata({ examples: [2000] })) })),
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['typo'] }))),
        v.metadata({ examples: [['typo']] }),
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title', 'author']] }),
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
        v.metadata({ examples: [['price']] }),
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
        v.metadata({ examples: [['the']] }),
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
        v.metadata({ examples: [['the', 'of']] }),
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
      v.partial(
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
      v.partial(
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
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )

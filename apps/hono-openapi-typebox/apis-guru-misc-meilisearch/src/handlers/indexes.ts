import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ examples: ['0'] })),
          limit: Type.Optional(Type.String({ examples: ['2'] })),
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
      toStandardSchemaV1(
        Type.Object({
          primaryKey: Type.Optional(Type.String({ examples: ['number'] })),
          uid: Type.Optional(Type.String({ examples: ['books'] })),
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
      toStandardSchemaV1(
        Type.Object({ primaryKey: Type.Optional(Type.String({ examples: ['title'] })) }),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(Type.String({ examples: ['1'] })),
          offset: Type.Optional(Type.String({ examples: ['10'] })),
          fields: Type.Optional(Type.String({ examples: ['id'] })),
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
      toStandardSchemaV1(
        Type.Object({ primaryKey: Type.Optional(Type.String({ examples: ['id'] })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            author: Type.Optional(Type.String({ examples: ['J. Austen'] })),
            date: Type.Optional(Type.String({ examples: ['1813'] })),
            id: Type.Optional(Type.Number({ examples: [2] })),
          }),
          { examples: [[{ author: 'J. Austen', date: '1813', id: 2 }]] },
        ),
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
      toStandardSchemaV1(
        Type.Object({ primaryKey: Type.Optional(Type.String({ examples: ['id'] })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            author: Type.Optional(Type.String({ examples: ['Jane Austen'] })),
            genre: Type.Optional(Type.String({ examples: ['romance'] })),
            id: Type.Optional(Type.Number({ examples: [2] })),
            price: Type.Optional(Type.Number({ examples: [3.5] })),
            title: Type.Optional(Type.String({ examples: ['Pride and Prejudice'] })),
          }),
          {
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
          },
        ),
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
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.String({ examples: ['id'] })) })),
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
      toStandardSchemaV1(Type.Array(Type.Number({ examples: [1] }), { examples: [[1, 2]] })),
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
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ examples: ['prinec'] })),
          offset: Type.Optional(Type.String({ examples: ['0'] })),
          limit: Type.Optional(Type.String({ examples: ['1'] })),
          attributesToRetrieve: Type.Optional(Type.String({ examples: ['title,author'] })),
          attributesToCrop: Type.Optional(Type.String({ examples: ['title'] })),
          attributesToHighlight: Type.Optional(Type.String({ examples: ['*'] })),
          cropLength: Type.Optional(Type.String({ examples: ['5'] })),
          cropMarker: Type.Optional(Type.String({ examples: ['[...]'] })),
          filter: Type.Optional(Type.String({ examples: ['genre="fantasy"'] })),
          showMatchesPosition: Type.Optional(Type.String({ examples: ['true'] })),
          facets: Type.Optional(Type.String({ examples: ['genre'] })),
          sort: Type.Optional(Type.String({ examples: ['price'] })),
          highlightPreTag: Type.Optional(Type.String({ examples: ['<mark>'] })),
          highlightPostTag: Type.Optional(Type.String({ examples: ['</mark>'] })),
          matchingStrategy: Type.Optional(Type.String({ examples: ['all'] })),
          page: Type.Optional(Type.String({ examples: ['2'] })),
          hitsPerPage: Type.Optional(Type.String({ examples: ['50'] })),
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
      toStandardSchemaV1(
        Type.Object({
          attributesToHighlight: Type.Optional(
            Type.Array(Type.String({ examples: ['title'] }), { examples: [['title']] }),
          ),
          q: Type.Optional(Type.String({ examples: [''] })),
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
      toStandardSchemaV1(
        Type.Object({
          displayedAttributes: Type.Optional(
            Type.Array(Type.String({ examples: ['title'] }), {
              examples: [['title', 'author', 'genre', 'price']],
            }),
          ),
          filterableAttributes: Type.Optional(
            Type.Array(Type.String({ examples: ['genre'] }), { examples: [['genre', 'price']] }),
          ),
          searchableAttributes: Type.Optional(
            Type.Array(Type.String({ examples: ['title'] }), { examples: [['title', 'author']] }),
          ),
          sortableAttributes: Type.Optional(
            Type.Array(Type.String({ examples: ['price'] }), { examples: [['price']] }),
          ),
          stopWords: Type.Optional(
            Type.Array(Type.String({ examples: ['of'] }), { examples: [['of', 'the']] }),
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
      toStandardSchemaV1(
        Type.Array(Type.String({ examples: ['title'] }), { examples: [['title']] }),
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
      toStandardSchemaV1(
        Type.Object({ maxValuesPerFacet: Type.Optional(Type.Number({ examples: [3000] })) }),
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
      toStandardSchemaV1(
        Type.Array(Type.String({ examples: ['genre'] }), { examples: [['genre']] }),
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
      toStandardSchemaV1(
        Type.Object({ maxTotalHits: Type.Optional(Type.Number({ examples: [2000] })) }),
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
      toStandardSchemaV1(Type.Array(Type.String({ examples: ['typo'] }), { examples: [['typo']] })),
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
      toStandardSchemaV1(
        Type.Array(Type.String({ examples: ['title'] }), { examples: [['title', 'author']] }),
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
      toStandardSchemaV1(
        Type.Array(Type.String({ examples: ['price'] }), { examples: [['price']] }),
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
      toStandardSchemaV1(Type.Array(Type.String({ examples: ['the'] }), { examples: [['the']] })),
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
      toStandardSchemaV1(
        Type.Array(Type.String({ examples: ['the'] }), { examples: [['the', 'of']] }),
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
      toStandardSchemaV1(
        Type.Object({
          'harry potter': Type.Optional(
            Type.Array(Type.String({ examples: ['hp'] }), { examples: [['hp']] }),
          ),
          hp: Type.Optional(
            Type.Array(Type.String({ examples: ['harry potter'] }), {
              examples: [['harry potter']],
            }),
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
      toStandardSchemaV1(
        Type.Object({
          disableOnAttributes: Type.Optional(
            Type.Array(Type.String({ examples: ['genre'] }), { examples: [['genre']] }),
          ),
          disableOnWords: Type.Optional(
            Type.Array(Type.String({ examples: ['Prince'] }), { examples: [['Prince']] }),
          ),
          minWordSizeForTypos: Type.Optional(
            Type.Object({
              oneTypo: Type.Optional(Type.Number({ examples: [2] })),
              twoTypos: Type.Optional(Type.Number({ examples: [11] })),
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
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            indexes: Type.Optional(
              Type.Array(Type.String({ examples: ['books'] }), {
                examples: [['books', 'books_temp']],
              }),
            ),
          }),
          { examples: [[{ indexes: ['books', 'books_temp'] }]] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

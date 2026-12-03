import { t, type UnwrapSchema } from 'elysia'

export const IndexesModel = {
  getIndexesQuery: t.Object({
    offset: t.Optional(t.String({ example: '0' })),
    limit: t.Optional(t.String({ example: '2' })),
  }),
  createIndexWithPrimaryKeyBody: t.Object({
    primaryKey: t.Optional(t.String({ example: 'number' })),
    uid: t.Optional(t.String({ example: 'books' })),
  }),
  udpateIndexBody: t.Object({ primaryKey: t.Optional(t.String({ example: 'title' })) }),
  getDocumentsQuery: t.Object({
    limit: t.Optional(t.String({ example: '1' })),
    offset: t.Optional(t.String({ example: '10' })),
    fields: t.Optional(t.String({ example: 'id' })),
  }),
  addOrUpdateDocumentsQuery: t.Object({ primaryKey: t.Optional(t.String({ example: 'id' })) }),
  addOrUpdateDocumentsBody: t.Array(
    t.Object({
      author: t.Optional(t.String({ example: 'J. Austen' })),
      date: t.Optional(t.String({ example: '1813' })),
      id: t.Optional(t.Number({ example: 2 })),
    }),
    { example: [{ author: 'J. Austen', date: '1813', id: 2 }] },
  ),
  addOrReplaceDocumentsQuery: t.Object({ primaryKey: t.Optional(t.String({ example: 'id' })) }),
  addOrReplaceDocumentsBody: t.Array(
    t.Object({
      author: t.Optional(t.String({ example: 'Jane Austen' })),
      genre: t.Optional(t.String({ example: 'romance' })),
      id: t.Optional(t.Number({ example: 2 })),
      price: t.Optional(t.Number({ example: 3.5 })),
      title: t.Optional(t.String({ example: 'Pride and Prejudice' })),
    }),
    {
      example: [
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
    },
  ),
  getOneDocumentQuery: t.Object({ fields: t.Optional(t.String({ example: 'id' })) }),
  deleteDocumentsBody: t.Array(t.Number({ example: 1 }), { example: [1, 2] }),
  searchInIndexQuery: t.Object({
    q: t.Optional(t.String({ example: 'prinec' })),
    offset: t.Optional(t.String({ example: '0' })),
    limit: t.Optional(t.String({ example: '1' })),
    attributesToRetrieve: t.Optional(t.String({ example: 'title,author' })),
    attributesToCrop: t.Optional(t.String({ example: 'title' })),
    attributesToHighlight: t.Optional(t.String({ example: '*' })),
    cropLength: t.Optional(t.String({ example: '5' })),
    cropMarker: t.Optional(t.String({ example: '[...]' })),
    filter: t.Optional(t.String({ example: 'genre="fantasy"' })),
    showMatchesPosition: t.Optional(t.String({ example: 'true' })),
    facets: t.Optional(t.String({ example: 'genre' })),
    sort: t.Optional(t.String({ example: 'price' })),
    highlightPreTag: t.Optional(t.String({ example: '<mark>' })),
    highlightPostTag: t.Optional(t.String({ example: '</mark>' })),
    matchingStrategy: t.Optional(t.String({ example: 'all' })),
    page: t.Optional(t.String({ example: '2' })),
    hitsPerPage: t.Optional(t.String({ example: '50' })),
  }),
  searchInIndex1Body: t.Object({
    attributesToHighlight: t.Optional(
      t.Array(t.String({ example: 'title' }), { example: ['title'] }),
    ),
    q: t.Optional(t.String({ example: '' })),
  }),
  updateSettingsBody: t.Object({
    displayedAttributes: t.Optional(
      t.Array(t.String({ example: 'title' }), { example: ['title', 'author', 'genre', 'price'] }),
    ),
    filterableAttributes: t.Optional(
      t.Array(t.String({ example: 'genre' }), { example: ['genre', 'price'] }),
    ),
    searchableAttributes: t.Optional(
      t.Array(t.String({ example: 'title' }), { example: ['title', 'author'] }),
    ),
    sortableAttributes: t.Optional(t.Array(t.String({ example: 'price' }), { example: ['price'] })),
    stopWords: t.Optional(t.Array(t.String({ example: 'of' }), { example: ['of', 'the'] })),
  }),
  updateDisplayedAttributesBody: t.Array(t.String({ example: 'title' }), { example: ['title'] }),
  updateFacetingBody: t.Object({ maxValuesPerFacet: t.Optional(t.Number({ example: 3000 })) }),
  updateFilterableAttributesBody: t.Array(t.String({ example: 'genre' }), { example: ['genre'] }),
  updatePaginationBody: t.Object({ maxTotalHits: t.Optional(t.Number({ example: 2000 })) }),
  updateRankingRulesBody: t.Array(t.String({ example: 'typo' }), { example: ['typo'] }),
  updateSearchableAttributesBody: t.Array(t.String({ example: 'title' }), {
    example: ['title', 'author'],
  }),
  updateSortableAttributesBody: t.Array(t.String({ example: 'price' }), { example: ['price'] }),
  getStopWordsBody: t.Array(t.String({ example: 'the' }), { example: ['the'] }),
  updateStopWordsBody: t.Array(t.String({ example: 'the' }), { example: ['the', 'of'] }),
  updateSynonymsBody: t.Object({
    'harry potter': t.Optional(t.Array(t.String({ example: 'hp' }), { example: ['hp'] })),
    hp: t.Optional(t.Array(t.String({ example: 'harry potter' }), { example: ['harry potter'] })),
  }),
  updateTypoToleranceBody: t.Object({
    disableOnAttributes: t.Optional(
      t.Array(t.String({ example: 'genre' }), { example: ['genre'] }),
    ),
    disableOnWords: t.Optional(t.Array(t.String({ example: 'Prince' }), { example: ['Prince'] })),
    minWordSizeForTypos: t.Optional(
      t.Object({
        oneTypo: t.Optional(t.Number({ example: 2 })),
        twoTypos: t.Optional(t.Number({ example: 11 })),
      }),
    ),
  }),
  swapIndexesBody: t.Array(
    t.Object({
      indexes: t.Optional(
        t.Array(t.String({ example: 'books' }), { example: ['books', 'books_temp'] }),
      ),
    }),
    { example: [{ indexes: ['books', 'books_temp'] }] },
  ),
} as const

export type IndexesModel = {
  [k in keyof typeof IndexesModel]: UnwrapSchema<(typeof IndexesModel)[k]>
}

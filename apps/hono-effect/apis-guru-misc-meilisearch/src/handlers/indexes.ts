import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    sValidator(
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
    sValidator(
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
  .get('/indexes/books', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books',
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
        }),
      ),
    ),
    sValidator(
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
  .delete('/indexes/books/documents', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/documents/1', (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/documents/2',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings',
    sValidator(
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
  .get('/indexes/books/settings/displayed-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/displayed-attributes',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
          jsonSchemaExamples: [['title']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/displayed-attributes', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/distinct-attribute', (c) => { throw new Error('Not implemented') })
  .put('/indexes/books/settings/distinct-attribute', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/distinct-attribute', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/faceting', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/faceting', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings/faceting',
    sValidator(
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
  .get('/indexes/books/settings/filterable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/filterable-attributes',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })).annotate({
          jsonSchemaExamples: [['genre']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/filterable-attributes', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/pagination', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/pagination', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings/pagination',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxTotalHits: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2000] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/ranking-rules', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/ranking-rules',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['typo'] })).annotate({
          jsonSchemaExamples: [['typo']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/ranking-rules', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/searchable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/searchable-attributes',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
          jsonSchemaExamples: [['title', 'author']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/searchable-attributes', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/sortable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/sortable-attributes',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['price'] })).annotate({
          jsonSchemaExamples: [['price']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/sortable-attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/settings/stop-words',
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['the'] })).annotate({
          jsonSchemaExamples: [['the', 'of']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/stop-words', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/synonyms', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/synonyms',
    sValidator(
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
  .delete('/indexes/books/settings/synonyms', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/typo-tolerance', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/typo-tolerance', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings/typo-tolerance',
    sValidator(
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
  .get('/indexes/books/stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/indexes/swap-indexes',
    sValidator(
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

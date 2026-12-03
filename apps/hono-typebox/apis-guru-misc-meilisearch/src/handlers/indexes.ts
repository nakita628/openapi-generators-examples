import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String({ examples: ['0'] })),
        limit: Type.Optional(Type.String({ examples: ['2'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes',
    tbValidator(
      'json',
      Type.Object({
        primaryKey: Type.Optional(Type.String({ examples: ['number'] })),
        uid: Type.Optional(Type.String({ examples: ['books'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books',
    tbValidator(
      'json',
      Type.Object({ primaryKey: Type.Optional(Type.String({ examples: ['title'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/documents',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String({ examples: ['1'] })),
        offset: Type.Optional(Type.String({ examples: ['10'] })),
        fields: Type.Optional(Type.String({ examples: ['id'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/documents',
    tbValidator(
      'query',
      Type.Object({ primaryKey: Type.Optional(Type.String({ examples: ['id'] })) }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          author: Type.Optional(Type.String({ examples: ['J. Austen'] })),
          date: Type.Optional(Type.String({ examples: ['1813'] })),
          id: Type.Optional(Type.Number({ examples: [2] })),
        }),
        { examples: [[{ author: 'J. Austen', date: '1813', id: 2 }]] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/documents',
    tbValidator(
      'query',
      Type.Object({ primaryKey: Type.Optional(Type.String({ examples: ['id'] })) }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/documents', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/documents/1', (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/documents/2',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String({ examples: ['id'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/documents/delete-batch',
    tbValidator('json', Type.Array(Type.Number({ examples: [1] }), { examples: [[1, 2]] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/search',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/search',
    tbValidator(
      'json',
      Type.Object({
        attributesToHighlight: Type.Optional(
          Type.Array(Type.String({ examples: ['title'] }), { examples: [['title']] }),
        ),
        q: Type.Optional(Type.String({ examples: [''] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/displayed-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/displayed-attributes',
    tbValidator(
      'json',
      Type.Array(Type.String({ examples: ['title'] }), { examples: [['title']] }),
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
    tbValidator(
      'json',
      Type.Object({ maxValuesPerFacet: Type.Optional(Type.Number({ examples: [3000] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/filterable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/filterable-attributes',
    tbValidator(
      'json',
      Type.Array(Type.String({ examples: ['genre'] }), { examples: [['genre']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/filterable-attributes', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/pagination', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/pagination', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings/pagination',
    tbValidator(
      'json',
      Type.Object({ maxTotalHits: Type.Optional(Type.Number({ examples: [2000] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/ranking-rules', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/ranking-rules',
    tbValidator('json', Type.Array(Type.String({ examples: ['typo'] }), { examples: [['typo']] })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/ranking-rules', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/searchable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/searchable-attributes',
    tbValidator(
      'json',
      Type.Array(Type.String({ examples: ['title'] }), { examples: [['title', 'author']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/searchable-attributes', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/sortable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/sortable-attributes',
    tbValidator(
      'json',
      Type.Array(Type.String({ examples: ['price'] }), { examples: [['price']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/sortable-attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/settings/stop-words',
    tbValidator('json', Type.Array(Type.String({ examples: ['the'] }), { examples: [['the']] })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/stop-words',
    tbValidator(
      'json',
      Type.Array(Type.String({ examples: ['the'] }), { examples: [['the', 'of']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/stop-words', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/synonyms', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/synonyms',
    tbValidator(
      'json',
      Type.Object({
        'harry potter': Type.Optional(
          Type.Array(Type.String({ examples: ['hp'] }), { examples: [['hp']] }),
        ),
        hp: Type.Optional(
          Type.Array(Type.String({ examples: ['harry potter'] }), { examples: [['harry potter']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/synonyms', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/typo-tolerance', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/typo-tolerance', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings/typo-tolerance',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/indexes/swap-indexes',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )

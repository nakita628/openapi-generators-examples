import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    sValidator(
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
    sValidator(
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
  .get('/indexes/books', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books',
    sValidator(
      'json',
      v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['title'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/documents',
    sValidator(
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
    sValidator(
      'query',
      v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
    ),
    sValidator(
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
    sValidator(
      'query',
      v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
    ),
    sValidator(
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
  .delete('/indexes/books/documents', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/documents/1', (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/documents/2',
    sValidator(
      'query',
      v.partial(v.object({ fields: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/documents/delete-batch',
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings',
    sValidator(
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
  .get('/indexes/books/settings/displayed-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/displayed-attributes',
    sValidator(
      'json',
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title']] }),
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
      v.partial(
        v.object({ maxValuesPerFacet: v.pipe(v.number(), v.metadata({ examples: [3000] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/filterable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/filterable-attributes',
    sValidator(
      'json',
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
        v.metadata({ examples: [['genre']] }),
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
      v.partial(v.object({ maxTotalHits: v.pipe(v.number(), v.metadata({ examples: [2000] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/ranking-rules', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/ranking-rules',
    sValidator(
      'json',
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['typo'] }))),
        v.metadata({ examples: [['typo']] }),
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title', 'author']] }),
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
        v.metadata({ examples: [['price']] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/sortable-attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/settings/stop-words',
    sValidator(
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
    sValidator(
      'json',
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
        v.metadata({ examples: [['the', 'of']] }),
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
  .delete('/indexes/books/settings/synonyms', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/typo-tolerance', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/typo-tolerance', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings/typo-tolerance',
    sValidator(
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
  .get('/indexes/books/stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/indexes/swap-indexes',
    sValidator(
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

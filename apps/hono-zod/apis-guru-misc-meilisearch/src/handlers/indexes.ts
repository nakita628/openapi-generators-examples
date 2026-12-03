import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    sValidator(
      'query',
      z.object({
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes',
    sValidator(
      'json',
      z.object({
        primaryKey: z
          .string()
          .meta({ examples: ['number'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books',
    sValidator(
      'json',
      z.object({
        primaryKey: z
          .string()
          .meta({ examples: ['title'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/documents',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/documents',
    sValidator(
      'query',
      z.object({
        primaryKey: z
          .string()
          .meta({ examples: ['id'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/documents',
    sValidator(
      'query',
      z.object({
        primaryKey: z
          .string()
          .meta({ examples: ['id'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/documents', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/documents/1', (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/documents/2',
    sValidator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({ examples: ['id'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/documents/delete-batch',
    sValidator('json', z.array(z.number().meta({ examples: [1] })).meta({ examples: [[1, 2]] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/books/search',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/search',
    sValidator(
      'json',
      z.object({
        attributesToHighlight: z
          .array(z.string().meta({ examples: ['title'] }))
          .meta({ examples: [['title']] })
          .exactOptional(),
        q: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/displayed-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/displayed-attributes',
    sValidator(
      'json',
      z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title']] }),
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
      z.object({
        maxValuesPerFacet: z
          .number()
          .meta({ examples: [3000] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/filterable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/filterable-attributes',
    sValidator(
      'json',
      z.array(z.string().meta({ examples: ['genre'] })).meta({ examples: [['genre']] }),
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
      z.object({
        maxTotalHits: z
          .number()
          .meta({ examples: [2000] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/ranking-rules', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/ranking-rules',
    sValidator(
      'json',
      z.array(z.string().meta({ examples: ['typo'] })).meta({ examples: [['typo']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/ranking-rules', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/searchable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/searchable-attributes',
    sValidator(
      'json',
      z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title', 'author']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/searchable-attributes', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/sortable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/sortable-attributes',
    sValidator(
      'json',
      z.array(z.string().meta({ examples: ['price'] })).meta({ examples: [['price']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/sortable-attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/settings/stop-words',
    sValidator(
      'json',
      z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/settings/stop-words',
    sValidator(
      'json',
      z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the', 'of']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/stop-words', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/synonyms', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/synonyms',
    sValidator(
      'json',
      z.object({
        'harry potter': z
          .array(z.string().meta({ examples: ['hp'] }))
          .meta({ examples: [['hp']] })
          .exactOptional(),
        hp: z
          .array(z.string().meta({ examples: ['harry potter'] }))
          .meta({ examples: [['harry potter']] })
          .exactOptional(),
      }),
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
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/indexes/swap-indexes',
    sValidator(
      'json',
      z
        .array(
          z.object({
            indexes: z
              .array(z.string().meta({ examples: ['books'] }))
              .meta({ examples: [['books', 'books_temp']] })
              .exactOptional(),
          }),
        )
        .meta({ examples: [[{ indexes: ['books', 'books_temp'] }]] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

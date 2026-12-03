import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    sValidator('query', type({ 'offset?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes',
    sValidator('json', type({ 'primaryKey?': 'string', 'uid?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books', (c) => { throw new Error('Not implemented') })
  .patch('/indexes/books', sValidator('json', type({ 'primaryKey?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/documents',
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string', 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/books/documents',
    sValidator('query', type({ 'primaryKey?': 'string' })),
    sValidator(
      'json',
      type(type({ 'author?': 'string', 'date?': 'string', 'id?': 'number' })).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/documents',
    sValidator('query', type({ 'primaryKey?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          'author?': 'string',
          'genre?': 'string',
          'id?': 'number',
          'price?': 'number',
          'title?': 'string',
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/documents', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/documents/1', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/documents/2', sValidator('query', type({ 'fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/indexes/books/documents/delete-batch', sValidator('json', type('number[]')), (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/books/search',
    sValidator(
      'query',
      type({
        'q?': 'string',
        'offset?': 'string',
        'limit?': 'string',
        'attributesToRetrieve?': 'string',
        'attributesToCrop?': 'string',
        'attributesToHighlight?': 'string',
        'cropLength?': 'string',
        'cropMarker?': 'string',
        'filter?': 'string',
        'showMatchesPosition?': 'string',
        'facets?': 'string',
        'sort?': 'string',
        'highlightPreTag?': 'string',
        'highlightPostTag?': 'string',
        'matchingStrategy?': 'string',
        'page?': 'string',
        'hitsPerPage?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/books/search',
    sValidator('json', type({ 'attributesToHighlight?': 'string[]', 'q?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings',
    sValidator(
      'json',
      type({
        'displayedAttributes?': 'string[]',
        'filterableAttributes?': 'string[]',
        'searchableAttributes?': 'string[]',
        'sortableAttributes?': 'string[]',
        'stopWords?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/displayed-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/displayed-attributes',
    sValidator('json', type('string[]')),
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
    sValidator('json', type({ 'maxValuesPerFacet?': 'number' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/filterable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/filterable-attributes',
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/filterable-attributes', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/pagination', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/pagination', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings/pagination',
    sValidator('json', type({ 'maxTotalHits?': 'number' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/settings/ranking-rules', (c) => { throw new Error('Not implemented') })
  .put('/indexes/books/settings/ranking-rules', sValidator('json', type('string[]')), (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/ranking-rules', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/searchable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/searchable-attributes',
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/searchable-attributes', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/sortable-attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/sortable-attributes',
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/sortable-attributes', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/stop-words', sValidator('json', type('string[]')), (c) => { throw new Error('Not implemented') })
  .put('/indexes/books/settings/stop-words', sValidator('json', type('string[]')), (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/stop-words', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/synonyms', (c) => { throw new Error('Not implemented') })
  .put(
    '/indexes/books/settings/synonyms',
    sValidator('json', type({ 'harry potter?': 'string[]', 'hp?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/indexes/books/settings/synonyms', (c) => { throw new Error('Not implemented') })
  .get('/indexes/books/settings/typo-tolerance', (c) => { throw new Error('Not implemented') })
  .delete('/indexes/books/settings/typo-tolerance', (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/books/settings/typo-tolerance',
    sValidator(
      'json',
      type({
        'disableOnAttributes?': 'string[]',
        'disableOnWords?': 'string[]',
        'minWordSizeForTypos?': type({ 'oneTypo?': 'number', 'twoTypos?': 'number' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/books/stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/indexes/swap-indexes',
    sValidator('json', type(type({ 'indexes?': 'string[]' })).array()),
    (c) => { throw new Error('Not implemented') },
  )

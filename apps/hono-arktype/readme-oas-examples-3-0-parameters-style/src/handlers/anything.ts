import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const anythingHandler = new Hono()
  .get(
    '/anything/headers',
    sValidator(
      'header',
      type({
        'primitive?': 'string',
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object?': type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/headers/simple',
    sValidator(
      'header',
      type({
        'primitive?': 'string',
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object?': type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/headers/simple',
    sValidator(
      'header',
      type({
        'primitive?': 'string',
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object?': type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/:primitive/:array/:object',
    sValidator(
      'param',
      type({
        primitive: 'string',
        array: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        object: type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/matrix/:primitive/:array/:object',
    sValidator(
      'param',
      type({
        primitive: 'string',
        array: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        object: type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/matrix/:primitive/:array/:object',
    sValidator(
      'param',
      type({
        primitive: 'string',
        array: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        object: type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/label/:primitive/:array/:object',
    sValidator(
      'param',
      type({
        primitive: 'string',
        array: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        object: type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/label/:primitive/:array/:object',
    sValidator(
      'param',
      type({
        primitive: 'string',
        array: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        object: type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/simple/:primitive/:array/:object',
    sValidator(
      'param',
      type({
        primitive: 'string',
        array: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        object: type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/simple/:primitive/:array/:object',
    sValidator(
      'param',
      type({
        primitive: 'string',
        array: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        object: type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query',
    sValidator(
      'query',
      type({
        'primitive?': 'string',
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object?': type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/form',
    sValidator(
      'query',
      type({
        'primitive?': 'string',
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object?': type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/query/form',
    sValidator(
      'query',
      type({
        'primitive?': 'string',
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object?': type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/spaceDelimited',
    sValidator(
      'query',
      type({
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object?': type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/pipeDelimited',
    sValidator(
      'query',
      type({
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object?': type({ 'name?': 'string', 'description?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/deepObject',
    sValidator('query', type({ 'object?': type({ 'name?': 'string', 'description?': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data',
    sValidator(
      'form',
      type({
        'primitive?': type('string').describe('A standard primitive.'),
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('A standard array.'),
        'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe('A standard object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/form-data/form',
    sValidator(
      'form',
      type({
        'primitive?': type('string').describe('A `form` style, exploded primitive.'),
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('A `form` style, exploded array.'),
        'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
          'A `form` style, exploded object.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/form',
    sValidator(
      'form',
      type({
        'primitive?': type('string').describe('A `form` style, non-exploded primitive.'),
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('A `form` style, non-exploded array.'),
        'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
          'A `form` style, non-exploded object.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/spaceDelimited',
    sValidator(
      'form',
      type({
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('A `spaceDelimited` style, non-exploded array.'),
        'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
          'A `spaceDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/pipeDelimited',
    sValidator(
      'form',
      type({
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('A `pipeDelimited` style, non-exploded array.'),
        'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
          'A `pipeDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/deepObject',
    sValidator(
      'form',
      type({
        'primitive?': type('string').describe('A `deepObject` style, non-exploded primitive.'),
        'array?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('A `deepObject` style, non-exploded array.'),
        'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
          'A `deepObject` style, non-exploded object.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

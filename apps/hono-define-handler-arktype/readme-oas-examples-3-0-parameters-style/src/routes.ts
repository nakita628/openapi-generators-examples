import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getCookiesHandler = defineHandler({
  cookie: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getCookiesFormNonExplodedHandler = defineHandler({
  cookie: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getCookiesFormExplodedHandler = defineHandler({
  cookie: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingHeadersHandler = defineHandler({
  header: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingHeadersSimpleHandler = defineHandler({
  header: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const postAnythingHeadersSimpleHandler = defineHandler({
  header: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingPathPrimitiveArrayObjectHandler = defineHandler({
  param: {
    '~standard': type({
      primitive: 'string',
      array: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      object: type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingPathMatrixPrimitiveArrayObjectHandler = defineHandler({
  param: {
    '~standard': type({
      primitive: 'string',
      array: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      object: type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const postAnythingPathMatrixPrimitiveArrayObjectHandler = defineHandler({
  param: {
    '~standard': type({
      primitive: 'string',
      array: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      object: type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingPathLabelPrimitiveArrayObjectHandler = defineHandler({
  param: {
    '~standard': type({
      primitive: 'string',
      array: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      object: type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const postAnythingPathLabelPrimitiveArrayObjectHandler = defineHandler({
  param: {
    '~standard': type({
      primitive: 'string',
      array: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      object: type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingPathSimplePrimitiveArrayObjectHandler = defineHandler({
  param: {
    '~standard': type({
      primitive: 'string',
      array: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      object: type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const postAnythingPathSimplePrimitiveArrayObjectHandler = defineHandler({
  param: {
    '~standard': type({
      primitive: 'string',
      array: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      object: type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingQueryHandler = defineHandler({
  query: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingQueryFormHandler = defineHandler({
  query: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const postAnythingQueryFormHandler = defineHandler({
  query: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingQuerySpaceDelimitedHandler = defineHandler({
  query: {
    '~standard': type({
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingQueryPipeDelimitedHandler = defineHandler({
  query: {
    '~standard': type({
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    })['~standard'],
  },
})

export const getAnythingQueryDeepObjectHandler = defineHandler({
  query: {
    '~standard': type({ 'object?': type({ 'name?': 'string', 'description?': 'string' }) })[
      '~standard'
    ],
  },
})

export const postAnythingFormDataHandler = defineHandler({
  form: {
    '~standard': type({
      'primitive?': type('string').describe('A standard primitive.'),
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('A standard array.'),
      'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe('A standard object.'),
    })['~standard'],
  },
})

export const putAnythingFormDataFormHandler = defineHandler({
  form: {
    '~standard': type({
      'primitive?': type('string').describe('A `form` style, exploded primitive.'),
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('A `form` style, exploded array.'),
      'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
        'A `form` style, exploded object.',
      ),
    })['~standard'],
  },
})

export const postAnythingFormDataFormHandler = defineHandler({
  form: {
    '~standard': type({
      'primitive?': type('string').describe('A `form` style, non-exploded primitive.'),
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('A `form` style, non-exploded array.'),
      'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
        'A `form` style, non-exploded object.',
      ),
    })['~standard'],
  },
})

export const postAnythingFormDataSpaceDelimitedHandler = defineHandler({
  form: {
    '~standard': type({
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('A `spaceDelimited` style, non-exploded array.'),
      'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
        'A `spaceDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
      ),
    })['~standard'],
  },
})

export const postAnythingFormDataPipeDelimitedHandler = defineHandler({
  form: {
    '~standard': type({
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('A `pipeDelimited` style, non-exploded array.'),
      'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
        'A `pipeDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
      ),
    })['~standard'],
  },
})

export const postAnythingFormDataDeepObjectHandler = defineHandler({
  form: {
    '~standard': type({
      'primitive?': type('string').describe('A `deepObject` style, non-exploded primitive.'),
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('A `deepObject` style, non-exploded array.'),
      'object?': type({ 'foo?': 'string', 'bar?': 'string' }).describe(
        'A `deepObject` style, non-exploded object.',
      ),
    })['~standard'],
  },
})

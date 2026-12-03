import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getCookiesHandler = defineHandler({
  cookie: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const getCookiesFormNonExplodedHandler = defineHandler({
  cookie: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const getCookiesFormExplodedHandler = defineHandler({
  cookie: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const getAnythingHeadersHandler = defineHandler({
  header: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const getAnythingHeadersSimpleHandler = defineHandler({
  header: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const postAnythingHeadersSimpleHandler = defineHandler({
  header: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const getAnythingPathPrimitiveArrayObjectHandler = defineHandler({
  param: v.object({
    primitive: v.string(),
    array: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    object: v.partial(v.object({ name: v.string(), description: v.string() })),
  }),
})

export const getAnythingPathMatrixPrimitiveArrayObjectHandler = defineHandler({
  param: v.object({
    primitive: v.string(),
    array: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    object: v.partial(v.object({ name: v.string(), description: v.string() })),
  }),
})

export const postAnythingPathMatrixPrimitiveArrayObjectHandler = defineHandler({
  param: v.object({
    primitive: v.string(),
    array: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    object: v.partial(v.object({ name: v.string(), description: v.string() })),
  }),
})

export const getAnythingPathLabelPrimitiveArrayObjectHandler = defineHandler({
  param: v.object({
    primitive: v.string(),
    array: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    object: v.partial(v.object({ name: v.string(), description: v.string() })),
  }),
})

export const postAnythingPathLabelPrimitiveArrayObjectHandler = defineHandler({
  param: v.object({
    primitive: v.string(),
    array: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    object: v.partial(v.object({ name: v.string(), description: v.string() })),
  }),
})

export const getAnythingPathSimplePrimitiveArrayObjectHandler = defineHandler({
  param: v.object({
    primitive: v.string(),
    array: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    object: v.partial(v.object({ name: v.string(), description: v.string() })),
  }),
})

export const postAnythingPathSimplePrimitiveArrayObjectHandler = defineHandler({
  param: v.object({
    primitive: v.string(),
    array: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    object: v.partial(v.object({ name: v.string(), description: v.string() })),
  }),
})

export const getAnythingQueryHandler = defineHandler({
  query: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const getAnythingQueryFormHandler = defineHandler({
  query: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const postAnythingQueryFormHandler = defineHandler({
  query: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const getAnythingQuerySpaceDelimitedHandler = defineHandler({
  query: v.partial(
    v.object({
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const getAnythingQueryPipeDelimitedHandler = defineHandler({
  query: v.partial(
    v.object({
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ name: v.string(), description: v.string() })),
    }),
  ),
})

export const getAnythingQueryDeepObjectHandler = defineHandler({
  query: v.partial(
    v.object({ object: v.partial(v.object({ name: v.string(), description: v.string() })) }),
  ),
})

export const postAnythingFormDataHandler = defineHandler({
  form: v.partial(
    v.object({
      primitive: v.pipe(v.string(), v.description('A standard primitive.')),
      array: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('A standard array.'),
      ),
      object: v.pipe(
        v.partial(v.object({ foo: v.string(), bar: v.string() })),
        v.description('A standard object.'),
      ),
    }),
  ),
})

export const putAnythingFormDataFormHandler = defineHandler({
  form: v.partial(
    v.object({
      primitive: v.pipe(v.string(), v.description('A `form` style, exploded primitive.')),
      array: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('A `form` style, exploded array.'),
      ),
      object: v.pipe(
        v.partial(v.object({ foo: v.string(), bar: v.string() })),
        v.description('A `form` style, exploded object.'),
      ),
    }),
  ),
})

export const postAnythingFormDataFormHandler = defineHandler({
  form: v.partial(
    v.object({
      primitive: v.pipe(v.string(), v.description('A `form` style, non-exploded primitive.')),
      array: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('A `form` style, non-exploded array.'),
      ),
      object: v.pipe(
        v.partial(v.object({ foo: v.string(), bar: v.string() })),
        v.description('A `form` style, non-exploded object.'),
      ),
    }),
  ),
})

export const postAnythingFormDataSpaceDelimitedHandler = defineHandler({
  form: v.partial(
    v.object({
      array: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('A `spaceDelimited` style, non-exploded array.'),
      ),
      object: v.pipe(
        v.partial(v.object({ foo: v.string(), bar: v.string() })),
        v.description(
          'A `spaceDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
        ),
      ),
    }),
  ),
})

export const postAnythingFormDataPipeDelimitedHandler = defineHandler({
  form: v.partial(
    v.object({
      array: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('A `pipeDelimited` style, non-exploded array.'),
      ),
      object: v.pipe(
        v.partial(v.object({ foo: v.string(), bar: v.string() })),
        v.description(
          'A `pipeDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
        ),
      ),
    }),
  ),
})

export const postAnythingFormDataDeepObjectHandler = defineHandler({
  form: v.partial(
    v.object({
      primitive: v.pipe(v.string(), v.description('A `deepObject` style, non-exploded primitive.')),
      array: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('A `deepObject` style, non-exploded array.'),
      ),
      object: v.pipe(
        v.partial(v.object({ foo: v.string(), bar: v.string() })),
        v.description('A `deepObject` style, non-exploded object.'),
      ),
    }),
  ),
})

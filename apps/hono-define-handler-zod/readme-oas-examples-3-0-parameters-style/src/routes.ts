import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getCookiesHandler = defineHandler({
  cookie: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const getCookiesFormNonExplodedHandler = defineHandler({
  cookie: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const getCookiesFormExplodedHandler = defineHandler({
  cookie: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const getAnythingHeadersHandler = defineHandler({
  header: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const getAnythingHeadersSimpleHandler = defineHandler({
  header: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const postAnythingHeadersSimpleHandler = defineHandler({
  header: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const getAnythingPathPrimitiveArrayObjectHandler = defineHandler({
  param: z.object({
    primitive: z.string(),
    array: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    object: z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
  }),
})

export const getAnythingPathMatrixPrimitiveArrayObjectHandler = defineHandler({
  param: z.object({
    primitive: z.string(),
    array: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    object: z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
  }),
})

export const postAnythingPathMatrixPrimitiveArrayObjectHandler = defineHandler({
  param: z.object({
    primitive: z.string(),
    array: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    object: z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
  }),
})

export const getAnythingPathLabelPrimitiveArrayObjectHandler = defineHandler({
  param: z.object({
    primitive: z.string(),
    array: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    object: z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
  }),
})

export const postAnythingPathLabelPrimitiveArrayObjectHandler = defineHandler({
  param: z.object({
    primitive: z.string(),
    array: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    object: z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
  }),
})

export const getAnythingPathSimplePrimitiveArrayObjectHandler = defineHandler({
  param: z.object({
    primitive: z.string(),
    array: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    object: z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
  }),
})

export const postAnythingPathSimplePrimitiveArrayObjectHandler = defineHandler({
  param: z.object({
    primitive: z.string(),
    array: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    object: z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
  }),
})

export const getAnythingQueryHandler = defineHandler({
  query: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const getAnythingQueryFormHandler = defineHandler({
  query: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const postAnythingQueryFormHandler = defineHandler({
  query: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const getAnythingQuerySpaceDelimitedHandler = defineHandler({
  query: z.object({
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const getAnythingQueryPipeDelimitedHandler = defineHandler({
  query: z.object({
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const getAnythingQueryDeepObjectHandler = defineHandler({
  query: z.object({
    object: z
      .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export const postAnythingFormDataHandler = defineHandler({
  form: z.object({
    primitive: z.string().meta({ description: 'A standard primitive.' }).exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'A standard array.' })
      .exactOptional(),
    object: z
      .object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() })
      .meta({ description: 'A standard object.' })
      .exactOptional(),
  }),
})

export const putAnythingFormDataFormHandler = defineHandler({
  form: z.object({
    primitive: z
      .string()
      .meta({ description: 'A `form` style, exploded primitive.' })
      .exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'A `form` style, exploded array.' })
      .exactOptional(),
    object: z
      .object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() })
      .meta({ description: 'A `form` style, exploded object.' })
      .exactOptional(),
  }),
})

export const postAnythingFormDataFormHandler = defineHandler({
  form: z.object({
    primitive: z
      .string()
      .meta({ description: 'A `form` style, non-exploded primitive.' })
      .exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'A `form` style, non-exploded array.' })
      .exactOptional(),
    object: z
      .object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() })
      .meta({ description: 'A `form` style, non-exploded object.' })
      .exactOptional(),
  }),
})

export const postAnythingFormDataSpaceDelimitedHandler = defineHandler({
  form: z.object({
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'A `spaceDelimited` style, non-exploded array.' })
      .exactOptional(),
    object: z
      .object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() })
      .meta({
        description:
          'A `spaceDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
      })
      .exactOptional(),
  }),
})

export const postAnythingFormDataPipeDelimitedHandler = defineHandler({
  form: z.object({
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'A `pipeDelimited` style, non-exploded array.' })
      .exactOptional(),
    object: z
      .object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() })
      .meta({
        description:
          'A `pipeDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
      })
      .exactOptional(),
  }),
})

export const postAnythingFormDataDeepObjectHandler = defineHandler({
  form: z.object({
    primitive: z
      .string()
      .meta({ description: 'A `deepObject` style, non-exploded primitive.' })
      .exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'A `deepObject` style, non-exploded array.' })
      .exactOptional(),
    object: z
      .object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() })
      .meta({ description: 'A `deepObject` style, non-exploded object.' })
      .exactOptional(),
  }),
})

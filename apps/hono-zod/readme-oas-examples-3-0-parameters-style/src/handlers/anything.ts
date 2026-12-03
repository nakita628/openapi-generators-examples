import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const anythingHandler = new Hono()
  .get(
    '/anything/headers',
    sValidator(
      'header',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/headers/simple',
    sValidator(
      'header',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/headers/simple',
    sValidator(
      'header',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/:primitive/:array/:object',
    sValidator(
      'param',
      z.object({
        primitive: z.string(),
        array: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/matrix/:primitive/:array/:object',
    sValidator(
      'param',
      z.object({
        primitive: z.string(),
        array: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/matrix/:primitive/:array/:object',
    sValidator(
      'param',
      z.object({
        primitive: z.string(),
        array: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/label/:primitive/:array/:object',
    sValidator(
      'param',
      z.object({
        primitive: z.string(),
        array: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/label/:primitive/:array/:object',
    sValidator(
      'param',
      z.object({
        primitive: z.string(),
        array: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/simple/:primitive/:array/:object',
    sValidator(
      'param',
      z.object({
        primitive: z.string(),
        array: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/simple/:primitive/:array/:object',
    sValidator(
      'param',
      z.object({
        primitive: z.string(),
        array: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        object: z.object({
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/form',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/query/form',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/spaceDelimited',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/pipeDelimited',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/deepObject',
    sValidator(
      'query',
      z.object({
        object: z
          .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data',
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/form-data/form',
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/form',
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/spaceDelimited',
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/pipeDelimited',
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/deepObject',
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )

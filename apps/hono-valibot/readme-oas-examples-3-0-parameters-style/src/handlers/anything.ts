import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const anythingHandler = new Hono()
  .get(
    '/anything/headers',
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/headers/simple',
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/headers/simple',
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/:primitive/:array/:object',
    sValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/matrix/:primitive/:array/:object',
    sValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/matrix/:primitive/:array/:object',
    sValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/label/:primitive/:array/:object',
    sValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/label/:primitive/:array/:object',
    sValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/simple/:primitive/:array/:object',
    sValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/simple/:primitive/:array/:object',
    sValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/form',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/query/form',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/spaceDelimited',
    sValidator(
      'query',
      v.partial(
        v.object({
          array: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          object: v.partial(v.object({ name: v.string(), description: v.string() })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/pipeDelimited',
    sValidator(
      'query',
      v.partial(
        v.object({
          array: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          object: v.partial(v.object({ name: v.string(), description: v.string() })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/deepObject',
    sValidator(
      'query',
      v.partial(
        v.object({ object: v.partial(v.object({ name: v.string(), description: v.string() })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data',
    sValidator(
      'form',
      v.partial(
        v.object({
          primitive: v.pipe(v.string(), v.description('A standard primitive.')),
          array: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/form-data/form',
    sValidator(
      'form',
      v.partial(
        v.object({
          primitive: v.pipe(v.string(), v.description('A `form` style, exploded primitive.')),
          array: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/form',
    sValidator(
      'form',
      v.partial(
        v.object({
          primitive: v.pipe(v.string(), v.description('A `form` style, non-exploded primitive.')),
          array: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/spaceDelimited',
    sValidator(
      'form',
      v.partial(
        v.object({
          array: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/pipeDelimited',
    sValidator(
      'form',
      v.partial(
        v.object({
          array: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/deepObject',
    sValidator(
      'form',
      v.partial(
        v.object({
          primitive: v.pipe(
            v.string(),
            v.description('A `deepObject` style, non-exploded primitive.'),
          ),
          array: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )

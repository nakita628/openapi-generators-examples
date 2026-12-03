import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const anythingHandler = new Hono()
  .get(
    '/anything/headers',
    tbValidator(
      'header',
      Type.Object({
        primitive: Type.Optional(Type.String()),
        array: Type.Optional(Type.Array(Type.String())),
        object: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/headers/simple',
    tbValidator(
      'header',
      Type.Object({
        primitive: Type.Optional(Type.String()),
        array: Type.Optional(Type.Array(Type.String())),
        object: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/headers/simple',
    tbValidator(
      'header',
      Type.Object({
        primitive: Type.Optional(Type.String()),
        array: Type.Optional(Type.Array(Type.String())),
        object: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/:primitive/:array/:object',
    tbValidator(
      'param',
      Type.Object({
        primitive: Type.String(),
        array: Type.Array(Type.String()),
        object: Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/matrix/:primitive/:array/:object',
    tbValidator(
      'param',
      Type.Object({
        primitive: Type.String(),
        array: Type.Array(Type.String()),
        object: Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/matrix/:primitive/:array/:object',
    tbValidator(
      'param',
      Type.Object({
        primitive: Type.String(),
        array: Type.Array(Type.String()),
        object: Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/label/:primitive/:array/:object',
    tbValidator(
      'param',
      Type.Object({
        primitive: Type.String(),
        array: Type.Array(Type.String()),
        object: Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/label/:primitive/:array/:object',
    tbValidator(
      'param',
      Type.Object({
        primitive: Type.String(),
        array: Type.Array(Type.String()),
        object: Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/simple/:primitive/:array/:object',
    tbValidator(
      'param',
      Type.Object({
        primitive: Type.String(),
        array: Type.Array(Type.String()),
        object: Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/simple/:primitive/:array/:object',
    tbValidator(
      'param',
      Type.Object({
        primitive: Type.String(),
        array: Type.Array(Type.String()),
        object: Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query',
    tbValidator(
      'query',
      Type.Object({
        primitive: Type.Optional(Type.String()),
        array: Type.Optional(Type.Array(Type.String())),
        object: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/form',
    tbValidator(
      'query',
      Type.Object({
        primitive: Type.Optional(Type.String()),
        array: Type.Optional(Type.Array(Type.String())),
        object: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/query/form',
    tbValidator(
      'query',
      Type.Object({
        primitive: Type.Optional(Type.String()),
        array: Type.Optional(Type.Array(Type.String())),
        object: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/spaceDelimited',
    tbValidator(
      'query',
      Type.Object({
        array: Type.Optional(Type.Array(Type.String())),
        object: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/pipeDelimited',
    tbValidator(
      'query',
      Type.Object({
        array: Type.Optional(Type.Array(Type.String())),
        object: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/deepObject',
    tbValidator(
      'query',
      Type.Object({
        object: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data',
    tbValidator(
      'form',
      Type.Object({
        primitive: Type.Optional(Type.String({ description: 'A standard primitive.' })),
        array: Type.Optional(Type.Array(Type.String(), { description: 'A standard array.' })),
        object: Type.Optional(
          Type.Object(
            { foo: Type.Optional(Type.String()), bar: Type.Optional(Type.String()) },
            { description: 'A standard object.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/form-data/form',
    tbValidator(
      'form',
      Type.Object({
        primitive: Type.Optional(
          Type.String({ description: 'A `form` style, exploded primitive.' }),
        ),
        array: Type.Optional(
          Type.Array(Type.String(), { description: 'A `form` style, exploded array.' }),
        ),
        object: Type.Optional(
          Type.Object(
            { foo: Type.Optional(Type.String()), bar: Type.Optional(Type.String()) },
            { description: 'A `form` style, exploded object.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/form',
    tbValidator(
      'form',
      Type.Object({
        primitive: Type.Optional(
          Type.String({ description: 'A `form` style, non-exploded primitive.' }),
        ),
        array: Type.Optional(
          Type.Array(Type.String(), { description: 'A `form` style, non-exploded array.' }),
        ),
        object: Type.Optional(
          Type.Object(
            { foo: Type.Optional(Type.String()), bar: Type.Optional(Type.String()) },
            { description: 'A `form` style, non-exploded object.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/spaceDelimited',
    tbValidator(
      'form',
      Type.Object({
        array: Type.Optional(
          Type.Array(Type.String(), {
            description: 'A `spaceDelimited` style, non-exploded array.',
          }),
        ),
        object: Type.Optional(
          Type.Object(
            { foo: Type.Optional(Type.String()), bar: Type.Optional(Type.String()) },
            {
              description:
                'A `spaceDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/pipeDelimited',
    tbValidator(
      'form',
      Type.Object({
        array: Type.Optional(
          Type.Array(Type.String(), {
            description: 'A `pipeDelimited` style, non-exploded array.',
          }),
        ),
        object: Type.Optional(
          Type.Object(
            { foo: Type.Optional(Type.String()), bar: Type.Optional(Type.String()) },
            {
              description:
                'A `pipeDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/deepObject',
    tbValidator(
      'form',
      Type.Object({
        primitive: Type.Optional(
          Type.String({ description: 'A `deepObject` style, non-exploded primitive.' }),
        ),
        array: Type.Optional(
          Type.Array(Type.String(), { description: 'A `deepObject` style, non-exploded array.' }),
        ),
        object: Type.Optional(
          Type.Object(
            { foo: Type.Optional(Type.String()), bar: Type.Optional(Type.String()) },
            { description: 'A `deepObject` style, non-exploded object.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const packagesHandler = new Hono()
  .get(
    '/packages/:owner',
    tbValidator('param', Type.Object({ owner: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Literal('alpine'),
            Type.Literal('arch'),
            Type.Literal('cargo'),
            Type.Literal('chef'),
            Type.Literal('composer'),
            Type.Literal('conan'),
            Type.Literal('conda'),
            Type.Literal('container'),
            Type.Literal('cran'),
            Type.Literal('debian'),
            Type.Literal('generic'),
            Type.Literal('go'),
            Type.Literal('helm'),
            Type.Literal('maven'),
            Type.Literal('npm'),
            Type.Literal('nuget'),
            Type.Literal('pub'),
            Type.Literal('pypi'),
            Type.Literal('rpm'),
            Type.Literal('rubygems'),
            Type.Literal('swift'),
            Type.Literal('terraform'),
            Type.Literal('terraform-module'),
            Type.Literal('vagrant'),
          ]),
        ),
        q: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), type: Type.String(), name: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packages/:owner/:type/:name',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), type: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/-/latest',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), type: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/link/:repo_name',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        type: Type.String(),
        name: Type.String(),
        repo_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/unlink',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), type: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        type: Type.String(),
        name: Type.String(),
        version: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packages/:owner/:type/:name/:version',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        type: Type.String(),
        name: Type.String(),
        version: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version/files',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        type: Type.String(),
        name: Type.String(),
        version: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

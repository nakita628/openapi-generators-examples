import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DescriptorTypeSchema, DescriptorTypeWithPlainSchema } from '../components'

export const toolsHandler = new Hono()
  .get(
    '/tools/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeVersions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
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
  .get(
    '/tools/:id/versions/:version_id',
    tbValidator('param', Type.Object({ id: Type.String(), version_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        alias: Type.Optional(Type.String()),
        toolClass: Type.Optional(Type.String()),
        descriptorType: Type.Optional(DescriptorTypeSchema),
        tags: Type.Optional(Type.Array(Type.String(), { minItems: 1 })),
        registry: Type.Optional(Type.String()),
        organization: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        toolname: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        author: Type.Optional(Type.String()),
        checker: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeVersions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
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
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: DescriptorTypeWithPlainSchema,
        version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor/:relative_path',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: DescriptorTypeWithPlainSchema,
        version_id: Type.String(),
        relative_path: Type.String({ pattern: '.+' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/tests',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: DescriptorTypeWithPlainSchema,
        version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/files',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), type: DescriptorTypeSchema, version_id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ format: Type.Optional(Type.Literal('zip')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/containerfile',
    tbValidator('param', Type.Object({ id: Type.String(), version_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

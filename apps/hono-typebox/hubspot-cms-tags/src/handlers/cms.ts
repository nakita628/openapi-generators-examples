import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputJsonNodeSchema,
  BatchInputStringSchema,
  BatchInputTagSchema,
  DetachFromLangGroupRequestVNextSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  TagSchema,
  TagCloneRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
} from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/blogs/2026-09/authors/cursor',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
        property: Type.Optional(Type.String({ examples: [null] })),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/authors/cursor/query',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
        property: Type.Optional(Type.String({ examples: [null] })),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/posts/cursor',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
        property: Type.Optional(Type.String({ examples: [null] })),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/posts/cursor/query',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
        property: Type.Optional(Type.String({ examples: [null] })),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/tags',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
        property: Type.Optional(Type.String({ examples: [null] })),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cms/blogs/2026-09/tags', tbValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cms/blogs/2026-09/tags/batch/archive',
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cms/blogs/2026-09/tags/batch/create', tbValidator('json', BatchInputTagSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cms/blogs/2026-09/tags/batch/read',
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/batch/update',
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', BatchInputJsonNodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/tags/cursor',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
        property: Type.Optional(Type.String({ examples: [null] })),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/tags/cursor/query',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
        property: Type.Optional(Type.String({ examples: [null] })),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/attach-to-lang-group',
    tbValidator('json', AttachToLangPrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/create-language-variation',
    tbValidator('json', TagCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/detach-from-lang-group',
    tbValidator('json', DetachFromLangGroupRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/blogs/2026-09/tags/multi-language/set-new-lang-primary',
    tbValidator('json', SetNewLanguagePrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/update-languages',
    tbValidator('json', UpdateLanguagesRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/tags/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        property: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/blogs/2026-09/tags/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/blogs/2026-09/tags/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BlogLanguageCloneRequestVNextSchema,
  DetachFromLangGroupRequestVNextSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
} from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/blog-settings/2026-09/settings',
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
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
    tbValidator('json', AttachToLangPrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
    tbValidator('json', BlogLanguageCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
    tbValidator('json', DetachFromLangGroupRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
    tbValidator('json', SetNewLanguagePrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/update-languages',
    tbValidator('json', UpdateLanguagesRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blog-settings/2026-09/settings/:blogId',
    tbValidator('param', Type.Object({ blogId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blog-settings/2026-09/settings/:blogId/revisions',
    tbValidator('param', Type.Object({ blogId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        before: Type.Optional(Type.String({ examples: [null] })),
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
  .get(
    '/cms/blog-settings/2026-09/settings/:blogId/revisions/:revisionId',
    tbValidator(
      'param',
      Type.Object({
        blogId: Type.String({ examples: [null] }),
        revisionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

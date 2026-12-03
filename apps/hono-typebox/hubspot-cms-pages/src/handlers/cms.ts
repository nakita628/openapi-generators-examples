import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AbTestCreateRequestVNextSchema,
  AbTestEndRequestVNextSchema,
  AbTestRerunRequestVNextSchema,
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputContentFolderSchema,
  BatchInputJsonNodeSchema,
  BatchInputPageSchema,
  BatchInputStringSchema,
  ContentCloneRequestVNextSchema,
  ContentFolderSchema,
  ContentLanguageCloneRequestVNextSchema,
  ContentScheduleRequestVNextSchema,
  DetachFromLangGroupRequestVNextSchema,
  PageSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
} from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/pages/2026-09/landing-pages',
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
  .post('/cms/pages/2026-09/landing-pages', tbValidator('json', PageSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cms/pages/2026-09/landing-pages/ab-test/create-variation',
    tbValidator('json', AbTestCreateRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/ab-test/end',
    tbValidator('json', AbTestEndRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/ab-test/rerun',
    tbValidator('json', AbTestRerunRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/archive',
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/create',
    tbValidator('json', BatchInputPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/read',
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
    '/cms/pages/2026-09/landing-pages/batch/update',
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
  .post(
    '/cms/pages/2026-09/landing-pages/clone',
    tbValidator('json', ContentCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders',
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
    '/cms/pages/2026-09/landing-pages/folders',
    tbValidator('json', ContentFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/archive',
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/create',
    tbValidator('json', BatchInputContentFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/read',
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
    '/cms/pages/2026-09/landing-pages/folders/batch/update',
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
    '/cms/pages/2026-09/landing-pages/folders/:objectId',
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
    '/cms/pages/2026-09/landing-pages/folders/:objectId',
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
    '/cms/pages/2026-09/landing-pages/folders/:objectId',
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
    tbValidator('json', ContentFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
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
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions/:revisionId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        revisionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions/:revisionId/restore',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        revisionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/attach-to-lang-group',
    tbValidator('json', AttachToLangPrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/create-language-variation',
    tbValidator('json', ContentLanguageCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/detach-from-lang-group',
    tbValidator('json', DetachFromLangGroupRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/pages/2026-09/landing-pages/multi-language/set-new-lang-primary',
    tbValidator('json', SetNewLanguagePrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/update-languages',
    tbValidator('json', UpdateLanguagesRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/schedule',
    tbValidator('json', ContentScheduleRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId',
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
    '/cms/pages/2026-09/landing-pages/:objectId',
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
    '/cms/pages/2026-09/landing-pages/:objectId',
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
    tbValidator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId/draft',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/pages/2026-09/landing-pages/:objectId/draft',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    tbValidator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/draft/push-live',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/draft/reset',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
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
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        revisionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId/restore',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        revisionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId/restore-to-draft',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        revisionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/site-pages',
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
  .post('/cms/pages/2026-09/site-pages', tbValidator('json', PageSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cms/pages/2026-09/site-pages/ab-test/create-variation',
    tbValidator('json', AbTestCreateRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/ab-test/end',
    tbValidator('json', AbTestEndRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/ab-test/rerun',
    tbValidator('json', AbTestRerunRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/archive',
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/create',
    tbValidator('json', BatchInputPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/read',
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
    '/cms/pages/2026-09/site-pages/batch/update',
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
  .post(
    '/cms/pages/2026-09/site-pages/clone',
    tbValidator('json', ContentCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/attach-to-lang-group',
    tbValidator('json', AttachToLangPrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/create-language-variation',
    tbValidator('json', ContentLanguageCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/detach-from-lang-group',
    tbValidator('json', DetachFromLangGroupRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/pages/2026-09/site-pages/multi-language/set-new-lang-primary',
    tbValidator('json', SetNewLanguagePrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/update-languages',
    tbValidator('json', UpdateLanguagesRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/schedule',
    tbValidator('json', ContentScheduleRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId',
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
    '/cms/pages/2026-09/site-pages/:objectId',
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
    '/cms/pages/2026-09/site-pages/:objectId',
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
    tbValidator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId/draft',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/pages/2026-09/site-pages/:objectId/draft',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    tbValidator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/draft/push-live',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/draft/reset',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId/revisions',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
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
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        revisionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId/restore',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        revisionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId/restore-to-draft',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        revisionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cms/pages/2026-09/landing-pages', sValidator('json', PageSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cms/pages/2026-09/landing-pages/ab-test/create-variation',
    sValidator('json', AbTestCreateRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/ab-test/end',
    sValidator('json', AbTestEndRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/ab-test/rerun',
    sValidator('json', AbTestRerunRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/archive',
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/create',
    sValidator('json', BatchInputPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/read',
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/update',
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputJsonNodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/clone',
    sValidator('json', ContentCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders',
    sValidator('json', ContentFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/archive',
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/create',
    sValidator('json', BatchInputContentFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/read',
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/update',
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputJsonNodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/pages/2026-09/landing-pages/folders/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/pages/2026-09/landing-pages/folders/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', ContentFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions/:revisionId',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions/:revisionId/restore',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/attach-to-lang-group',
    sValidator('json', AttachToLangPrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/create-language-variation',
    sValidator('json', ContentLanguageCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/detach-from-lang-group',
    sValidator('json', DetachFromLangGroupRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/pages/2026-09/landing-pages/multi-language/set-new-lang-primary',
    sValidator('json', SetNewLanguagePrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/update-languages',
    sValidator('json', UpdateLanguagesRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/schedule',
    sValidator('json', ContentScheduleRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/pages/2026-09/landing-pages/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/pages/2026-09/landing-pages/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId/draft',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/pages/2026-09/landing-pages/:objectId/draft',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/draft/push-live',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/draft/reset',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId/restore',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId/restore-to-draft',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/site-pages',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cms/pages/2026-09/site-pages', sValidator('json', PageSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cms/pages/2026-09/site-pages/ab-test/create-variation',
    sValidator('json', AbTestCreateRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/ab-test/end',
    sValidator('json', AbTestEndRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/ab-test/rerun',
    sValidator('json', AbTestRerunRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/archive',
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/create',
    sValidator('json', BatchInputPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/read',
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/update',
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputJsonNodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/clone',
    sValidator('json', ContentCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/attach-to-lang-group',
    sValidator('json', AttachToLangPrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/create-language-variation',
    sValidator('json', ContentLanguageCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/detach-from-lang-group',
    sValidator('json', DetachFromLangGroupRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/pages/2026-09/site-pages/multi-language/set-new-lang-primary',
    sValidator('json', SetNewLanguagePrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/update-languages',
    sValidator('json', UpdateLanguagesRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/schedule',
    sValidator('json', ContentScheduleRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/pages/2026-09/site-pages/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/pages/2026-09/site-pages/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId/draft',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/pages/2026-09/site-pages/:objectId/draft',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/draft/push-live',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/draft/reset',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId/revisions',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId/restore',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId/restore-to-draft',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

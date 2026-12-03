import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreatePublicCrmObjectTagRequestSchema,
  PatchPublicCrmObjectTagRequestSchema,
  ReplacePublicCrmObjectTagRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/object-tags/2026-09/:objectTypeId',
    sValidator('param', z.object({ objectTypeId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/object-tags/2026-09/:objectTypeId',
    sValidator('param', z.object({ objectTypeId: z.string().meta({ examples: [null] }) })),
    sValidator('json', CreatePublicCrmObjectTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        tagId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        tagId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', ReplacePublicCrmObjectTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        tagId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        tagId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PatchPublicCrmObjectTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

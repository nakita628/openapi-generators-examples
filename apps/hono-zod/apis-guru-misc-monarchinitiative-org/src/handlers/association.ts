import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const associationHandler = new Hono()
  .get(
    '/association/between/:subject/:object',
    sValidator('param', z.object({ object: z.string(), subject: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/find/:subject_category',
    sValidator('param', z.object({ subject_category: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        subject_taxon: z.string().exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/find/:subject_category/:object_category',
    sValidator('param', z.object({ object_category: z.string(), subject_category: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        subject: z.string().exactOptional(),
        object: z.string().exactOptional(),
        subject_taxon: z.string().exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/from/:subject',
    sValidator('param', z.object({ subject: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/to/:object',
    sValidator('param', z.object({ object: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/type/:association_type',
    sValidator('param', z.object({ association_type: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        subject: z.string().exactOptional(),
        object: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/association/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })

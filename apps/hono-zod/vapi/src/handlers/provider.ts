import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const providerHandler = new Hono()
  .get(
    '/provider/:provider/:resourceName',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provider/:provider/:resourceName',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
      }),
    ),
    sValidator('header', z.object({ 'content-type': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provider/:provider/:resourceName/:id',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/provider/:provider/:resourceName/:id',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/provider/:provider/:resourceName/:id',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

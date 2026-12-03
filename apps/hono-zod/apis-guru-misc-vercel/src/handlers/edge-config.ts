import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const edgeConfigHandler = new Hono()
  .get(
    '/edge-config',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge-config',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        items: z
          .record(
            z.string(),
            z.xor([
              z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
              z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
            ]),
          )
          .refine((val) => Object.keys(val).every((key) => new RegExp('^[\\\\w-]+$').test(key)))
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[\\w-]+$/)
          .max(32),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId',
    sValidator('param', z.object({ edgeConfigId: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge-config/:edgeConfigId',
    sValidator('param', z.object({ edgeConfigId: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        slug: z
          .string()
          .regex(/^[\\w-]+$/)
          .max(32),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId',
    sValidator('param', z.object({ edgeConfigId: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/item/:edgeConfigItemKey',
    sValidator('param', z.object({ edgeConfigId: z.string(), edgeConfigItemKey: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/items',
    sValidator('param', z.object({ edgeConfigId: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/edge-config/:edgeConfigId/items',
    sValidator('param', z.object({ edgeConfigId: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        items: z.array(
          z.xor([
            z.object({
              key: z
                .string()
                .regex(/^[\\w-]+$/)
                .max(256),
              operation: z.xor([z.literal('create'), z.literal('update'), z.literal('upsert')]),
              value: z.xor([
                z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
                z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
              ]),
            }),
            z.object({
              key: z
                .string()
                .regex(/^[\\w-]+$/)
                .max(256),
              operation: z.literal('delete'),
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge-config/:edgeConfigId/token',
    sValidator('param', z.object({ edgeConfigId: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator('json', z.strictObject({ label: z.string().max(52) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/token/:token',
    sValidator('param', z.object({ edgeConfigId: z.string(), token: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/tokens',
    sValidator('param', z.object({ edgeConfigId: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId/tokens',
    sValidator('param', z.object({ edgeConfigId: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator('json', z.strictObject({ tokens: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )

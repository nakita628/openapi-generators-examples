import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchInputPropertyCreateSchema,
  BatchInputPropertyNameSchema,
  BatchReadInputPropertyNameSchema,
  PropertyCreateSchema,
  PropertyGroupCreateSchema,
  PropertyGroupUpdateSchema,
  PropertyUpdateSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/properties/2026-09/:objectType',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        dataSensitivity: z
          .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
          .default('non_sensitive')
          .meta({ examples: [null] })
          .exactOptional(),
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', PropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/archive',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/create',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/read',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchReadInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/groups',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', PropertyGroupCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator(
      'param',
      z.object({
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator(
      'param',
      z.object({
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator(
      'param',
      z.object({
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PropertyGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        dataSensitivity: z
          .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
          .default('non_sensitive')
          .meta({ examples: [null] })
          .exactOptional(),
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )

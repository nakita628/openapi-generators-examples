import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WorkflowTriggerSchema, WorkflowTypeSchema } from '../components'

export const pluginsHandler = new Hono()
  .get(
    '/plugins',
    sValidator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/methods',
    sValidator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pluginName: z.string().exactOptional(),
        pluginVersion: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trigger: WorkflowTriggerSchema.exactOptional(),
        type: WorkflowTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/plugins/templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/plugins/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

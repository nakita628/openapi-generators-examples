import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ZoneSchema } from '../components'

export const templateHandler = new Hono()
  .get('/template/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/template/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Template name' }).exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Template Description' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ 'target-zone': ZoneSchema.meta({ description: 'Target Zone name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/template/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/template',
    sValidator(
      'query',
      z.object({
        visibility: z.enum(['private', 'public']).exactOptional(),
        family: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template',
    sValidator(
      'json',
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Template with support for Application Consistent Snapshots' })
          .exactOptional(),
        maintainer: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template maintainer' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Template description' })
          .exactOptional(),
        'ssh-key-enabled': z.boolean().meta({ description: 'Enable SSH key-based login' }),
        name: z.string().min(1).max(255).meta({ description: 'Template name' }),
        'default-user': z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template default user' })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Template size' })
          .exactOptional(),
        'password-enabled': z.boolean().meta({ description: 'Enable password-based login' }),
        build: z.string().min(1).max(255).meta({ description: 'Template build' }).exactOptional(),
        checksum: z.string().min(1).meta({ description: 'Template MD5 checksum' }),
        'boot-mode': z
          .enum(['legacy', 'uefi'])
          .meta({ description: 'Boot mode (default: legacy)' })
          .exactOptional(),
        url: z.string().min(1).meta({ description: 'Template source URL' }),
        version: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template version' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

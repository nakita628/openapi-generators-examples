import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RegistryConfigurationRequestSchema } from '../components'

export const registriesHandler = new Hono()
  .get(
    '/registries',
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries',
    sValidator('query', z.object({ validate: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    sValidator('json', RegistryConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registries/:registry',
    sValidator('param', z.object({ registry: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registries/:registry',
    sValidator('param', z.object({ registry: z.string() })),
    sValidator('query', z.object({ validate: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    sValidator('json', RegistryConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registries/:registry',
    sValidator('param', z.object({ registry: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

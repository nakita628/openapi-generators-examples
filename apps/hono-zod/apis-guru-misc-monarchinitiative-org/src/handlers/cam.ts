import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const camHandler = new Hono()
  .get(
    '/cam/activity',
    sValidator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/instance/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cam/instances', (c) => { throw new Error('Not implemented') })
  .get('/cam/model', (c) => { throw new Error('Not implemented') })
  .get('/cam/model/contributors', (c) => { throw new Error('Not implemented') })
  .get(
    '/cam/model/properties',
    sValidator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/property_values',
    sValidator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/query',
    sValidator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cam/model/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cam/physical_interaction',
    sValidator(
      'query',
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

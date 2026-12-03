import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tagGroupsJsonHandler = new Hono()
  .get('/tag_groups.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/tag_groups.json',
    tbValidator('json', Type.Object({ name: Type.String() }, { additionalProperties: false })),
    (c) => { throw new Error('Not implemented') },
  )

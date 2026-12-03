import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  tbValidator('query', Type.Object({ authorizableId: Type.String(), changelog: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

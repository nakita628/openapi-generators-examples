import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const domainsBatchDeleteHandler = new Hono().post(
  '/domains:batchDelete',
  tbValidator(
    'json',
    Type.Array(
      Type.Object({
        item: Type.String({ description: 'Domain to delete', examples: ['example.com'] }),
        type: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
          description: 'Type of domain to delete',
          examples: ['allow'],
        }),
        kind: Type.Union([Type.Literal('exact'), Type.Literal('regex')], {
          description: 'Kind of domain to delete',
          examples: ['exact'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

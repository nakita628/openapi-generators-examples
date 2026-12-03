import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const templatesHandler = new Hono()
  .get(
    '/templates/email/info',
    tbValidator(
      'query',
      Type.Object({
        email_template_id: Type.Optional(Type.String({ examples: ['{{email_template_id}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/email/list',
    tbValidator(
      'query',
      Type.Object({
        modified_after: Type.Optional(Type.String({ examples: ['2020-01-01T01:01:01.000000'] })),
        modified_before: Type.Optional(Type.String({ examples: ['2020-02-01T01:01:01.000000'] })),
        limit: Type.Optional(Type.String({ examples: ['1'] })),
        offset: Type.Optional(Type.String({ examples: ['0'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

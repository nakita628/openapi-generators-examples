import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const applicationsHandler = new Hono()
  .get(
    '/applications/:applicationId/authorizations',
    tbValidator('param', Type.Object({ applicationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:applicationId/logo',
    tbValidator('param', Type.Object({ applicationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const containersHandler = new Hono().get(
  '/containers/:namespace/:repo/resolve/:path',
  tbValidator(
    'param',
    Type.Object({
      namespace: Type.String(),
      repo: Type.String(),
      path: Type.String({ description: 'Wildcard path parameter' }),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      noContentDisposition: Type.Optional(Type.String()),
      download: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      accept: Type.Optional(
        Type.Literal('application/vnd.xet-fileinfo+json', {
          description: 'Returns json information about the XET file info',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

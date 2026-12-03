import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const datasetsHandler = new Hono()
  .get(
    '/datasets/:namespace/:repo/resolve/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        range: Type.Optional(
          Type.String({ description: 'The range in bytes of the file to download' }),
        ),
        accept: Type.Optional(
          Type.Literal('application/vnd.xet-fileinfo+json', {
            description:
              'Returns json information about the XET file info - if the file is a xet file',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:namespace/:repo/ask-access',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator('json', Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:namespace/:repo/user-access-report',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

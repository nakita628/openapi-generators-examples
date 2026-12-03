import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const esHandler = new Hono()
  .get(
    '/es/blog/:pageName:mediaTypeExtension',
    tbValidator(
      'param',
      Type.Object({ mediaTypeExtension: Type.Literal('.json'), pageName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/glossary/:pageName:mediaTypeExtension',
    tbValidator(
      'param',
      Type.Object({ mediaTypeExtension: Type.Literal('.json'), pageName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/question/:pageName:mediaTypeExtension',
    tbValidator(
      'param',
      Type.Object({ mediaTypeExtension: Type.Literal('.json'), pageName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:pageName:mediaTypeExtension',
    tbValidator(
      'param',
      Type.Object({ mediaTypeExtension: Type.Literal('.json'), pageName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:stateName:mediaTypeExtension',
    tbValidator(
      'param',
      Type.Object({ mediaTypeExtension: Type.Literal('.json'), stateName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

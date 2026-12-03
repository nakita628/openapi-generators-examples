import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const vHandler = new Hono()
  .get(
    '/_v/cms/api/:builderId/',
    tbValidator('param', Type.Object({ builderId: Type.String({ examples: ['faststore'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type',
    tbValidator(
      'param',
      Type.Object({
        builderId: Type.String({ examples: ['faststore'] }),
        'content-type': Type.String({ examples: ['plp'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        versionId: Type.Optional(
          Type.String({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] }),
        ),
        releaseId: Type.Optional(Type.String({ examples: ['6196c277c6dce15f9709a2a7'] })),
        'filters[{field}]': Type.Optional(Type.String({ examples: ['published'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type/:document-id/',
    tbValidator(
      'param',
      Type.Object({
        builderId: Type.String({ examples: ['faststore'] }),
        'content-type': Type.String({ examples: ['plp'] }),
        'document-id': Type.String({ examples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        versionId: Type.Optional(
          Type.String({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] }),
        ),
        releaseId: Type.Optional(Type.String({ examples: ['6196c277c6dce15f9709a2a7'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/FacebookPosts/ByUri',
    tbValidator(
      'query',
      Type.Object({
        uri: Type.Optional(Type.String({ default: '' })),
        'api-version': Type.Optional(Type.String({ default: '1.0' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Home',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key/Minister',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/Images/:guid',
    tbValidator('param', Type.Object({ guid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey',
    tbValidator('param', Type.Object({ newsletterKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey',
    tbValidator('param', Type.Object({ newsletterKey: Type.String(), editionKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey/Articles/:articleKey',
    tbValidator(
      'param',
      Type.Object({
        newsletterKey: Type.String(),
        editionKey: Type.String(),
        articleKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts',
    tbValidator(
      'query',
      Type.Object({
        postKeys: Type.Optional(Type.Array(Type.String())),
        'api-version': Type.Optional(Type.String({ default: '1.0' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:indexKind/:indexKey',
    tbValidator('param', Type.Object({ indexKind: Type.String(), indexKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        postKind: Type.Optional(Type.String({ default: '' })),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'api-version': Type.Optional(Type.String({ default: '1.0' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:reference',
    tbValidator('param', Type.Object({ reference: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Latest/:indexKind/:indexKey',
    tbValidator('param', Type.Object({ indexKind: Type.String(), indexKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        postKind: Type.Optional(Type.String({ default: '' })),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'api-version': Type.Optional(Type.String({ default: '1.0' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/LatestMediaUri/:mediaType',
    tbValidator('param', Type.Object({ mediaType: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ResourceLinks',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: '1.0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

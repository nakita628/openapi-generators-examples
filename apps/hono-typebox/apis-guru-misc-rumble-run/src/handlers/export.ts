import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const exportHandler = new Hono()
  .get(
    '/export/org/assets.cisco.csv',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.csv',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.json',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.jsonl',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.nmap.xml',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/assets.servicenow.csv', (c) => { throw new Error('Not implemented') })
  .get('/export/org/assets.servicenow.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/assets/sync/created/assets.json',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        since: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets/sync/updated/assets.json',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        since: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.csv',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.json',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.jsonl',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/services.servicenow.csv', (c) => { throw new Error('Not implemented') })
  .get('/export/org/sites.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/sites.json',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/sites.jsonl',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.csv',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.json',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.jsonl',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

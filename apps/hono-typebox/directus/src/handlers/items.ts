import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const itemsHandler = new Hono()
  .get(
    '/items/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -1,
              () => 'must be >= -1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        groupBy: Type.Optional(Type.Array(Type.String())),
        export: Type.Optional(
          Type.Union([
            Type.Literal('csv'),
            Type.Literal('csv_utf8'),
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('yaml'),
          ]),
        ),
        version: Type.Optional(Type.String()),
        backlink: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        meta: Type.Optional(
          Type.Union([
            Type.String(),
            Type.Array(Type.Union([Type.Literal('total_count'), Type.Literal('filter_count')])),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/items/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/items/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/items/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -1,
              () => 'must be >= -1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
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
    '/items/:collection/:id',
    tbValidator(
      'param',
      Type.Object({
        collection: Type.String(),
        id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String({
            description: 'Unique identifier of the item.',
            examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        version: Type.Optional(Type.String()),
        versionRaw: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/items/:collection/:id',
    tbValidator(
      'param',
      Type.Object({
        collection: Type.String(),
        id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String({
            description: 'Unique identifier of the item.',
            examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/items/:collection/:id',
    tbValidator(
      'param',
      Type.Object({
        collection: Type.String(),
        id: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String({
            description: 'Unique identifier of the item.',
            examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
        ]),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )

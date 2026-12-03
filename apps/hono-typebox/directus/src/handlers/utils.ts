import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FilesSchema, QuerySchema } from '../components'

export const utilsHandler = new Hono()
  .post(
    '/utils/sort/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        item: Type.Optional(Type.Number({ description: 'Primary key of item to move' })),
        to: Type.Optional(
          Type.Number({ description: 'Primary key of item where to move the current item to' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import',
    tbValidator(
      'query',
      Type.Object({
        mode: Type.Optional(
          Type.Union([Type.Literal('add'), Type.Literal('merge')], { default: 'add' }),
        ),
        dryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dangerouslyAllowDelete: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.String({
            description: 'A JSON file containing an array of `{ collection, items }` objects.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        background: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/export/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        format: Type.Union(
          [
            Type.Literal('csv'),
            Type.Literal('csv_utf8'),
            Type.Literal('xml'),
            Type.Literal('json'),
            Type.Literal('yaml'),
          ],
          { description: 'What file format to save the export to.' },
        ),
        query: QuerySchema,
        file: Type.Optional(FilesSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/utils/cache/clear', (c) => { throw new Error('Not implemented') })
  .get(
    '/utils/random/string',
    tbValidator(
      'query',
      Type.Object({
        length: Type.Optional(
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

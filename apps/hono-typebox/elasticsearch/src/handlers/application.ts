import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesNameSchema,
  SearchApplicationTypesSearchApplicationParametersSchema,
  SearchApplicationTypesEventTypeSchema,
} from '../components'

export const applicationHandler = new Hono()
  .get(
    '/_application/search_application/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_application/search_application/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        create: Type.Optional(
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
    tbValidator('json', SearchApplicationTypesSearchApplicationParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_application/search_application/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/analytics/:name',
    tbValidator('param', Type.Object({ name: Type.Array(TypesNameSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_application/analytics/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_application/analytics/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_application/analytics', (c) => { throw new Error('Not implemented') })
  .get(
    '/_application/search_application',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String()),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/analytics/:collection_name/event/:event_type',
    tbValidator(
      'param',
      Type.Object({
        collection_name: TypesNameSchema,
        event_type: SearchApplicationTypesEventTypeSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(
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
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/search_application/:name/_render_query',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'json',
      Type.Object({ params: Type.Optional(Type.Record(Type.String(), Type.Object({}))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/search_application/:name/_search',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        typed_keys: Type.Optional(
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
    tbValidator(
      'json',
      Type.Object({
        params: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Query parameters specific to this request, which will override any defaults specified in the template.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/search_application/:name/_search',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        typed_keys: Type.Optional(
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
    tbValidator(
      'json',
      Type.Object({
        params: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Query parameters specific to this request, which will override any defaults specified in the template.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

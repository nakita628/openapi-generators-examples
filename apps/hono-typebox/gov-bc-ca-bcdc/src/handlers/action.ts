import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionHandler = new Hono()
  .get(
    '/action/organization_activity_list',
    tbValidator(
      'query',
      Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_activity_list_html',
    tbValidator(
      'query',
      Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_autocomplete',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ default: 'ministry' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
    '/action/organization_follower_count',
    tbValidator(
      'query',
      Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_follower_list',
    tbValidator(
      'query',
      Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_list',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
    '/action/organization_list_for_user',
    tbValidator(
      'query',
      Type.Object({ permission: Type.Optional(Type.String({ default: '"edit_group"' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_revision_list',
    tbValidator(
      'query',
      Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_show',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })),
        include_datasets: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_activity_list',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '31' }),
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
    '/action/package_activity_list_html',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '31' }),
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
    '/action/package_autocomplete',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ default: '"Okanagan Lake"' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
    '/action/package_list',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
    '/action/package_relationships_list',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })),
        id2: Type.Optional(Type.String({ default: 'important-fossil-areas' })),
        rel: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_revision_list',
    tbValidator(
      'query',
      Type.Object({ id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_search',
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String({ default: '"Okanagan Lake"' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_show',
    tbValidator(
      'query',
      Type.Object({ id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/related_list',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        dataset: Type.Optional(Type.String()),
        type_filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        featured: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/resource_search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ default: 'format:csv' })),
        fields: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
    '/action/resource_show',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ default: 'e6c8bb1d-3726-418b-9b7e-1d97a9bbb817' })),
        include_tracking: Type.Optional(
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
  .get('/action/status_show', (c) => { throw new Error('Not implemented') })
  .get(
    '/action/tag_list',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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

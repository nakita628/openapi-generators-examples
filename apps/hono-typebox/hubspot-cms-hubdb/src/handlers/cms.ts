import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchInputHubDbTableRowBatchCloneRequestSchema,
  BatchInputHubDbTableRowV3BatchUpdateRequestSchema,
  BatchInputHubDbTableRowV3RequestSchema,
  BatchInputStringSchema,
  HubDbTableCloneRequestSchema,
  HubDbTableRowV3RequestSchema,
  HubDbTableV3RequestSchema,
} from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/hubdb/2026-09/tables',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        contentType: Type.Optional(Type.String({ examples: [null] })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        isGetLocalizedSchema: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cms/hubdb/2026-09/tables', tbValidator('json', HubDbTableV3RequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/cms/hubdb/2026-09/tables/draft',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        contentType: Type.Optional(Type.String({ examples: [null] })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        isGetLocalizedSchema: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeForeignIds: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        isGetLocalizedSchema: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/cms/hubdb/2026-09/tables/:tableIdOrName',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeForeignIds: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        isGetLocalizedSchema: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeForeignIds: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        isGetLocalizedSchema: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', HubDbTableV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/clone',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('json', HubDbTableCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/export',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ format: Type.Optional(Type.String({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/import',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator(
      'form',
      Type.Object(
        {
          config: Type.Optional(Type.String({ examples: [null] })),
          file: Type.Optional(Type.String({ examples: [null] })),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/publish',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        includeForeignIds: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/reset',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        includeForeignIds: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/cms/hubdb/2026-09/tables/:tableIdOrName/export',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ format: Type.Optional(Type.String({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('json', HubDbTableRowV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/batch/read',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/clone',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputHubDbTableRowBatchCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/create',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputHubDbTableRowV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/purge',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/read',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/replace',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputHubDbTableRowV3BatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/update',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputHubDbTableRowV3BatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId',
    tbValidator(
      'param',
      Type.Object({
        rowId: Type.String({ pattern: '\\d+', examples: [null] }),
        tableIdOrName: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    tbValidator(
      'param',
      Type.Object({
        rowId: Type.String({ pattern: '\\d+', examples: [null] }),
        tableIdOrName: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    tbValidator(
      'param',
      Type.Object({
        rowId: Type.String({ pattern: '\\d+', examples: [null] }),
        tableIdOrName: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', HubDbTableRowV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    tbValidator(
      'param',
      Type.Object({
        rowId: Type.String({ pattern: '\\d+', examples: [null] }),
        tableIdOrName: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    tbValidator(
      'param',
      Type.Object({
        rowId: Type.String({ pattern: '\\d+', examples: [null] }),
        tableIdOrName: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', HubDbTableRowV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft/clone',
    tbValidator(
      'param',
      Type.Object({
        rowId: Type.String({ pattern: '\\d+', examples: [null] }),
        tableIdOrName: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/unpublish',
    tbValidator('param', Type.Object({ tableIdOrName: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        includeForeignIds: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/cms/hubdb/2026-09/tables/:tableIdOrName/versions/:versionId',
    tbValidator(
      'param',
      Type.Object({
        tableIdOrName: Type.String({ examples: [null] }),
        versionId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ examples: [null], pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

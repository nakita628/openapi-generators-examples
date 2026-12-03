import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const bookmarksHandler = new Hono()
  .get(
    '/bookmarks',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.Union(
            [
              Type.String({ maxLength: 255, description: 'Bookmark ID' }),
              Type.Array(Type.String({ maxLength: 255, description: 'Bookmark ID' })),
            ],
            { description: 'Filter by bookmark IDs' },
          ),
        ),
        name: Type.Optional(
          Type.Union(
            [
              Type.String({
                pattern: '^[A-z0-9-_]+$',
                maxLength: 155,
                description: 'Bookmark name',
              }),
              Type.Array(
                Type.String({
                  pattern: '^[A-z0-9-_]+$',
                  maxLength: 155,
                  description: 'Bookmark name',
                }),
              ),
            ],
            { description: 'Filter by bookmark name' },
          ),
        ),
        webhook_id: Type.Optional(
          Type.Union(
            [
              Type.String({ maxLength: 255, description: 'Connection ID' }),
              Type.Array(Type.String({ maxLength: 255, description: 'Connection ID' })),
            ],
            { description: 'Filter by associated connection ID' },
          ),
        ),
        event_data_id: Type.Optional(
          Type.Union(
            [
              Type.String({ maxLength: 255, description: 'Event Data ID' }),
              Type.Array(Type.String({ maxLength: 255, description: 'Event Data ID' })),
            ],
            { description: 'Filter by associated event data ID' },
          ),
        ),
        label: Type.Optional(
          Type.Union(
            [
              Type.String({ maxLength: 255, description: 'Bookmark label' }),
              Type.Array(Type.String({ maxLength: 255, description: 'Bookmark label' })),
            ],
            { description: 'Filter by label' },
          ),
        ),
        last_used_at: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.String({ format: 'date-time', description: 'Last used date' }),
                Type.Null(),
              ]),
              Type.Object(
                {
                  gt: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  gte: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  le: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  lte: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  any: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                },
                { additionalProperties: false },
              ),
            ],
            { description: 'Filter by last used date' },
          ),
        ),
        order_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('created_at'),
              Type.Array(Type.Literal('created_at'), { minItems: 2, maxItems: 2 }),
            ],
            { description: 'Sort key(s)' },
          ),
        ),
        dir: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
              Type.Array(Type.Union([Type.Literal('asc'), Type.Literal('desc')]), {
                minItems: 2,
                maxItems: 2,
              }),
            ],
            { description: 'Sort direction(s)' },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The ID to provide in the query to get the next set of results',
          }),
        ),
        prev: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The ID to provide in the query to get the previous set of results',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks',
    tbValidator(
      'json',
      Type.Object(
        {
          event_data_id: Type.String({
            maxLength: 255,
            description: 'ID of the event data to bookmark',
          }),
          webhook_id: Type.String({
            maxLength: 255,
            description: 'ID of the associated connection',
          }),
          label: Type.String({ maxLength: 255, description: 'Descriptive name of the bookmark' }),
          name: Type.Optional(
            Type.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'A unique, human-friendly name for the bookmark',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookmarks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          event_data_id: Type.Optional(
            Type.String({ maxLength: 255, description: 'ID of the event data to bookmark' }),
          ),
          webhook_id: Type.Optional(
            Type.String({ maxLength: 255, description: 'ID of the associated connection' }),
          ),
          label: Type.Optional(
            Type.String({ maxLength: 255, description: 'Descriptive name of the bookmark' }),
          ),
          name: Type.Optional(
            Type.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'A unique, human-friendly name for the bookmark',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:id/raw_body',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:id/trigger',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          target: Type.Optional(
            Type.Union([Type.Literal('http'), Type.Literal('cli')], {
              description: 'Bookmark target',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

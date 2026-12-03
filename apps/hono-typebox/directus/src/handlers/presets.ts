import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const presetsHandler = new Hono()
  .get(
    '/presets',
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
    '/presets',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        collection: Type.String({
          description: 'What collection this collection preset is used for.',
          examples: ['articles'],
        }),
        title: Type.Optional(
          Type.String({
            description:
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            examples: ['Highly rated articles'],
          }),
        ),
        role: Type.Optional(
          Type.String({
            description:
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
            examples: [null],
          }),
        ),
        search: Type.Optional(
          Type.String({
            description: 'What the user searched for in search/filter in the header bar.',
          }),
        ),
        filters: Type.Optional(
          Type.Array(
            Type.Object({
              key: Type.Optional(Type.String({ examples: ['aHKLAakdVghzD'] })),
              field: Type.Optional(Type.String({ examples: ['rating'] })),
              operator: Type.Optional(Type.String({ examples: ['gte'] })),
              value: Type.Optional(Type.Integer({ examples: [4.5] })),
            }),
          ),
        ),
        layout: Type.Optional(Type.String({ description: 'Name of the view type that is used.' })),
        layout_query: Type.Optional(
          Type.String({
            description:
              "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          }),
        ),
        layout_options: Type.Optional(
          Type.String({
            description:
              'Options of the views. The properties in here are controlled by the layout.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/presets', (c) => { throw new Error('Not implemented') })
  .patch(
    '/presets',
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
    tbValidator(
      'json',
      Type.Object({
        keys: Type.Optional(Type.Array(Type.String())),
        data: Type.Optional(
          Type.Object({
            collection: Type.String({
              description: 'What collection this collection preset is used for.',
              examples: ['articles'],
            }),
            title: Type.Optional(
              Type.String({
                description:
                  'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
                examples: ['Highly rated articles'],
              }),
            ),
            role: Type.Optional(
              Type.String({
                description:
                  'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
                examples: [null],
              }),
            ),
            search: Type.Optional(
              Type.String({
                description: 'What the user searched for in search/filter in the header bar.',
              }),
            ),
            filters: Type.Optional(
              Type.Array(
                Type.Object({
                  key: Type.Optional(Type.String({ examples: ['aHKLAakdVghzD'] })),
                  field: Type.Optional(Type.String({ examples: ['rating'] })),
                  operator: Type.Optional(Type.String({ examples: ['gte'] })),
                  value: Type.Optional(Type.Integer({ examples: [4.5] })),
                }),
              ),
            ),
            layout: Type.Optional(
              Type.String({ description: 'Name of the view type that is used.' }),
            ),
            layout_query: Type.Optional(
              Type.String({
                description:
                  "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
              }),
            ),
            layout_options: Type.Optional(
              Type.String({
                description:
                  'Options of the views. The properties in here are controlled by the layout.',
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presets/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/presets/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/presets/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        collection: Type.String({
          description: 'What collection this collection preset is used for.',
          examples: ['articles'],
        }),
        title: Type.Optional(
          Type.String({
            description:
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            examples: ['Highly rated articles'],
          }),
        ),
        role: Type.Optional(
          Type.Integer({
            description:
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          }),
        ),
        search_query: Type.Optional(
          Type.String({
            description: 'What the user searched for in search/filter in the header bar.',
          }),
        ),
        filters: Type.Optional(
          Type.Array(
            Type.Object({
              field: Type.Optional(Type.String({ examples: ['rating'] })),
              operator: Type.Optional(Type.String({ examples: ['gte'] })),
              value: Type.Optional(Type.Integer({ examples: [4.5] })),
            }),
          ),
        ),
        view_type: Type.Optional(
          Type.String({ description: 'Name of the view type that is used. Defaults to tabular.' }),
        ),
        view_query: Type.Optional(
          Type.String({
            description:
              "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          }),
        ),
        view_options: Type.Optional(
          Type.String({
            description:
              'Options of the views. The properties in here are controlled by the layout.',
          }),
        ),
        translation: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

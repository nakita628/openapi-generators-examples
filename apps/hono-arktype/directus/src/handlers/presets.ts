import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const presetsHandler = new Hono()
  .get(
    '/presets',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/presets',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        collection: type('string').describe('What collection this collection preset is used for.'),
        'title?': type('string').describe(
          'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
        ),
        'role?': type('string').describe(
          'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        ),
        'search?': type('string').describe(
          'What the user searched for in search/filter in the header bar.',
        ),
        'filters?': type(
          type({
            'key?': 'string',
            'field?': 'string',
            'operator?': 'string',
            'value?': 'number.integer',
          }),
        ).array(),
        'layout?': type('string').describe('Name of the view type that is used.'),
        'layout_query?': type('string').describe(
          "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        ),
        'layout_options?': type('string').describe(
          'Options of the views. The properties in here are controlled by the layout.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/presets', (c) => { throw new Error('Not implemented') })
  .patch(
    '/presets',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    sValidator(
      'json',
      type({
        'keys?': 'string[]',
        'data?': type({
          collection: type('string').describe(
            'What collection this collection preset is used for.',
          ),
          'title?': type('string').describe(
            'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
          ),
          'role?': type('string').describe(
            'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          ),
          'search?': type('string').describe(
            'What the user searched for in search/filter in the header bar.',
          ),
          'filters?': type(
            type({
              'key?': 'string',
              'field?': 'string',
              'operator?': 'string',
              'value?': 'number.integer',
            }),
          ).array(),
          'layout?': type('string').describe('Name of the view type that is used.'),
          'layout_query?': type('string').describe(
            "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          ),
          'layout_options?': type('string').describe(
            'Options of the views. The properties in here are controlled by the layout.',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presets/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/presets/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/presets/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        collection: type('string').describe('What collection this collection preset is used for.'),
        'title?': type('string').describe(
          'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
        ),
        'role?': type('number.integer').describe(
          'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        ),
        'search_query?': type('string').describe(
          'What the user searched for in search/filter in the header bar.',
        ),
        'filters?': type(
          type({ 'field?': 'string', 'operator?': 'string', 'value?': 'number.integer' }),
        ).array(),
        'view_type?': type('string').describe(
          'Name of the view type that is used. Defaults to tabular.',
        ),
        'view_query?': type('string').describe(
          "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        ),
        'view_options?': type('string').describe(
          'Options of the views. The properties in here are controlled by the layout.',
        ),
        'translation?': type({}).describe(
          'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

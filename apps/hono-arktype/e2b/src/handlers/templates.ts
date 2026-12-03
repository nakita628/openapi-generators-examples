import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TemplateUpdateRequestSchema,
  LogLevelSchema,
  TemplateBuildStatusSchema,
  LogsDirectionSchema,
  LogsSourceSchema,
  AssignTemplateTagsRequestSchema,
  DeleteTemplateTagsRequestSchema,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates/:templateID/files/:hash',
    sValidator(
      'param',
      type({
        templateID: 'string',
        hash: type('string')
          .and(/^[0-9a-f]{64}$/)
          .describe('Hash of the files (lowercase hex SHA-256)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    sValidator(
      'query',
      type({
        'teamID?': type('string').describe(
          'Identifier of the team, as its UUID or its public project ID (prj_)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID',
    sValidator('param', type({ templateID: 'string' })),
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/:templateID', sValidator('param', type({ templateID: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/templates/:templateID',
    sValidator('param', type({ templateID: 'string' })),
    sValidator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds',
    sValidator('param', type({ templateID: 'string' })),
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TemplateBuildStatusSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/status',
    sValidator('param', type({ templateID: 'string', buildID: 'string' })),
    sValidator(
      'query',
      type({
        'logsOffset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
          ),
        'level?': LogLevelSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/logs',
    sValidator('param', type({ templateID: 'string', buildID: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
          ),
        'direction?': LogsDirectionSchema,
        'level?': LogLevelSchema,
        'source?': LogsSourceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/tags',
    sValidator(
      'header',
      type({
        'idempotency-key?': type('string')
          .and(/^[a-z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator('json', AssignTemplateTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/tags', sValidator('json', DeleteTemplateTagsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/templates/:templateID/tags',
    sValidator('param', type({ templateID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/groups',
    sValidator('param', type({ templateID: 'string' })),
    sValidator(
      'query',
      type({
        'assignmentLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 25',
          ),
        'tagsLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'tagsCursor?': 'string',
        'search?': type('string')
          .and(/^[a-z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'sort?': "'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/count',
    sValidator('param', type({ templateID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/exists',
    sValidator('param', type({ templateID: 'string' })),
    sValidator(
      'query',
      type({
        tag: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/:tag/assignments',
    sValidator('param', type({ templateID: 'string', tag: type('string').describe('Tag name') })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/aliases/:alias',
    sValidator('param', type({ alias: type('string').describe('Template alias') })),
    (c) => { throw new Error('Not implemented') },
  )

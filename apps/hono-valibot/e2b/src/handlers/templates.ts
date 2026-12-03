import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        templateID: v.string(),
        hash: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{64}$/)),
          v.description('Hash of the files (lowercase hex SHA-256)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    sValidator(
      'query',
      v.partial(
        v.object({
          teamID: v.pipe(
            v.string(),
            v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator(
      'query',
      v.object({
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator(
      'query',
      v.object({
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TemplateBuildStatusSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(100),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/status',
    sValidator('param', v.object({ templateID: v.string(), buildID: v.string() })),
    sValidator(
      'query',
      v.object({
        logsOffset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        level: v.optional(LogLevelSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/logs',
    sValidator('param', v.object({ templateID: v.string(), buildID: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        direction: v.optional(LogsDirectionSchema),
        level: v.optional(LogLevelSchema),
        source: v.optional(LogsSourceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/tags',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.regex(/^[a-z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        }),
      ),
    ),
    sValidator('json', AssignTemplateTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/tags', sValidator('json', DeleteTemplateTagsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/templates/:templateID/tags',
    sValidator('param', v.object({ templateID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/groups',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator(
      'query',
      v.object({
        assignmentLimit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(25),
            ),
            '6',
          ),
          v.metadata({ default: 6 }),
        ),
        tagsLimit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        tagsCursor: v.optional(v.string()),
        search: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9._-]*$/), v.maxCodePoints(64))),
        sort: v.optional(
          v.picklist(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']),
          'latest_desc',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/count',
    sValidator('param', v.object({ templateID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/exists',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator('query', v.object({ tag: v.pipe(v.string(), v.minCodePoints(1)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/:tag/assignments',
    sValidator(
      'param',
      v.object({ templateID: v.string(), tag: v.pipe(v.string(), v.description('Tag name')) }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/aliases/:alias',
    sValidator('param', v.object({ alias: v.pipe(v.string(), v.description('Template alias')) })),
    (c) => { throw new Error('Not implemented') },
  )

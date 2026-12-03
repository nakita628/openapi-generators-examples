import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        templateID: z.string(),
        hash: z
          .string()
          .regex(/^[0-9a-f]{64}$/)
          .meta({ description: 'Hash of the files (lowercase hex SHA-256)' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    sValidator(
      'query',
      z.object({
        teamID: z
          .string()
          .meta({
            description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TemplateBuildStatusSchema).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/status',
    sValidator('param', z.object({ templateID: z.string(), buildID: z.string() })),
    sValidator(
      'query',
      z.object({
        logsOffset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        level: LogLevelSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/logs',
    sValidator('param', z.object({ templateID: z.string(), buildID: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        direction: LogsDirectionSchema.exactOptional(),
        level: LogLevelSchema.exactOptional(),
        source: LogsSourceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/tags',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .regex(/^[a-z0-9-]+$/)
          .min(1)
          .max(255)
          .exactOptional(),
      }),
    ),
    sValidator('json', AssignTemplateTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/tags', sValidator('json', DeleteTemplateTagsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/templates/:templateID/tags',
    sValidator('param', z.object({ templateID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/groups',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator(
      'query',
      z.object({
        assignmentLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(25),
          )
          .default(6)
          .exactOptional(),
        tagsLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        tagsCursor: z.string().exactOptional(),
        search: z
          .string()
          .regex(/^[a-z0-9._-]*$/)
          .max(64)
          .exactOptional(),
        sort: z
          .enum(['latest_desc', 'latest_asc', 'name_asc', 'name_desc'])
          .default('latest_desc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/count',
    sValidator('param', z.object({ templateID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/exists',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator('query', z.object({ tag: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/:tag/assignments',
    sValidator(
      'param',
      z.object({ templateID: z.string(), tag: z.string().meta({ description: 'Tag name' }) }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/aliases/:alias',
    sValidator('param', z.object({ alias: z.string().meta({ description: 'Template alias' }) })),
    (c) => { throw new Error('Not implemented') },
  )

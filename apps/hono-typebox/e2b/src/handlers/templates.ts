import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        templateID: Type.String(),
        hash: Type.String({
          pattern: '^[0-9a-f]{64}$',
          description: 'Hash of the files (lowercase hex SHA-256)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    tbValidator(
      'query',
      Type.Object({
        teamID: Type.Optional(
          Type.String({
            description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        statuses: Type.Optional(Type.Array(TemplateBuildStatusSchema, { uniqueItems: true })),
        tags: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/status',
    tbValidator('param', Type.Object({ templateID: Type.String(), buildID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        logsOffset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        level: Type.Optional(LogLevelSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/logs',
    tbValidator('param', Type.Object({ templateID: Type.String(), buildID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        direction: Type.Optional(LogsDirectionSchema),
        level: Type.Optional(LogLevelSchema),
        source: Type.Optional(LogsSourceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/tags',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
        ),
      }),
    ),
    tbValidator('json', AssignTemplateTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/tags', tbValidator('json', DeleteTemplateTagsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/templates/:templateID/tags',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/groups',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        assignmentLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '6' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tagsLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tagsCursor: Type.Optional(Type.String()),
        search: Type.Optional(Type.String({ pattern: '^[a-z0-9._-]*$', maxLength: 64 })),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('latest_desc'),
              Type.Literal('latest_asc'),
              Type.Literal('name_asc'),
              Type.Literal('name_desc'),
            ],
            { default: 'latest_desc' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/count',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/exists',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator('query', Type.Object({ tag: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/:tag/assignments',
    tbValidator(
      'param',
      Type.Object({ templateID: Type.String(), tag: Type.String({ description: 'Tag name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/templates/aliases/:alias',
    tbValidator('param', Type.Object({ alias: Type.String({ description: 'Template alias' }) })),
    (c) => { throw new Error('Not implemented') },
  )

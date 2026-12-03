import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TemplateUpdateRequestSchema,
  SandboxStateSchema,
  OrderDirectionSchema,
  NewSandboxV2Schema,
  ConnectSandboxV2Schema,
  TemplateBuildStartV2Schema,
  LogLevelSchema,
  LogsDirectionSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/sandboxes',
    tbValidator(
      'query',
      Type.Object({
        metadata: Type.Optional(Type.String()),
        state: Type.Optional(Type.Array(SandboxStateSchema)),
        order: Type.Optional(OrderDirectionSchema),
        startedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        template: Type.Optional(Type.String()),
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
  .post(
    '/v2/sandboxes',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
        ),
      }),
    ),
    tbValidator('json', NewSandboxV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/:sandboxID/logs',
    tbValidator('param', Type.Object({ sandboxID: Type.String() })),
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        direction: Type.Optional(LogsDirectionSchema),
        level: Type.Optional(LogLevelSchema),
        search: Type.Optional(Type.String({ maxLength: 256 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/:sandboxID/connect',
    tbValidator('param', Type.Object({ sandboxID: Type.String() })),
    tbValidator('json', ConnectSandboxV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templates',
    tbValidator(
      'query',
      Type.Object({
        teamID: Type.Optional(
          Type.String({
            description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
          }),
        ),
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
  .post(
    '/v2/templates/:templateID/builds/:buildID',
    tbValidator('param', Type.Object({ templateID: Type.String(), buildID: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
        ),
      }),
    ),
    tbValidator('json', TemplateBuildStartV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templates/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/templates/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

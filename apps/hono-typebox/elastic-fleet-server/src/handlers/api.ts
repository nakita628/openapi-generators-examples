import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  EnrollRequestSchema,
  CheckinRequestSchema,
  AckRequestSchema,
  UploadBeginRequestSchema,
  UploadCompleteRequestSchema,
  AuditUnenrollRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/status',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String()),
        'elastic-api-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/enroll',
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.String(),
        'x-request-id': Type.Optional(Type.String()),
        'elastic-api-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EnrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/checkin',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'accept-encoding': Type.Optional(Type.String()),
        'content-encoding': Type.Optional(Type.Literal('gzip')),
        'user-agent': Type.String(),
        'x-request-id': Type.Optional(Type.String()),
        'elastic-api-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CheckinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/acks',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String()),
        'elastic-api-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/artifacts/:id/:sha2',
    tbValidator('param', Type.Object({ id: Type.String(), sha2: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String()),
        'elastic-api-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String()),
        'elastic-api-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UploadBeginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/fleet/uploads/:id/:chunkNum',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
        chunkNum: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        'x-chunk-sha2': Type.String({
          examples: ['0c4a81b85a6b7ff00bde6c32e1e8be33b4b793b3b7b5cb03db93f77f7c9374d1'],
        }),
        'x-request-id': Type.Optional(Type.String()),
        'elastic-api-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String()),
        'elastic-api-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UploadCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/file/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ source: Type.Optional(Type.String({ examples: ['archive'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'elastic-api-version': Type.Optional(Type.String()),
        'x-request-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/agents/upgrades/:major.:minor.:patch/pgp-public-key',
    tbValidator(
      'param',
      Type.Object({
        major: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        minor: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        patch: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        'elastic-api-version': Type.Optional(Type.String()),
        'x-request-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/audit/unenroll',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String()),
        'elastic-api-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AuditUnenrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

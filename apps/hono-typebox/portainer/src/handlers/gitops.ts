import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  GitopsRepositoryFilePreviewPayloadSchema,
  SourcesGitSourceCreatePayloadSchema,
  SourcesGitSourceUpdatePayloadSchema,
  SourcesSourceAccessUpdatePayloadSchema,
} from '../components'

export const gitopsHandler = new Hono()
  .post(
    '/gitops/repo/file/preview',
    tbValidator('json', GitopsRepositoryFilePreviewPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([Type.Literal('git'), Type.Literal('helm'), Type.Literal('oci')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources/:id',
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
  .put(
    '/gitops/sources/:id',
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
    tbValidator('json', SourcesGitSourceUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gitops/sources/:id',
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
  .put(
    '/gitops/sources/:id/access',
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
    tbValidator('json', SourcesSourceAccessUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gitops/sources/:id/test',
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
    tbValidator('json', SourcesGitSourceUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources/:id/workflows',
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
  .post('/gitops/sources/git', tbValidator('json', SourcesGitSourceCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/gitops/sources/summary', (c) => { throw new Error('Not implemented') })
  .post('/gitops/sources/test', tbValidator('json', SourcesGitSourceCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/gitops/workflows',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('name'),
            Type.Literal('status'),
            Type.Literal('creationDate'),
            Type.Literal('lastSyncDate'),
          ]),
        ),
        order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endpointIds: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('healthy'),
            Type.Literal('syncing'),
            Type.Literal('error'),
            Type.Literal('paused'),
            Type.Literal('unknown'),
          ]),
        ),
        type: Type.Optional(Type.Literal('stack')),
        platform: Type.Optional(
          Type.Union([
            Type.Literal('dockerStandalone'),
            Type.Literal('dockerSwarm'),
            Type.Literal('kubernetes'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/workflows/:id',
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
  .get('/gitops/workflows/summary', (c) => { throw new Error('Not implemented') })

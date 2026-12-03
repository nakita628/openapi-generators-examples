import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  GitopsRepositoryFilePreviewPayloadSchema,
  SourcesGitSourceCreatePayloadSchema,
  SourcesGitSourceUpdatePayloadSchema,
  SourcesSourceAccessUpdatePayloadSchema,
} from '../components'

export const gitopsHandler = new Hono()
  .post(
    '/gitops/repo/file/preview',
    sValidator('json', GitopsRepositoryFilePreviewPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources',
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          sort: v.string(),
          order: v.string(),
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.string(),
          type: v.picklist(['git', 'helm', 'oci']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gitops/sources/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', SourcesGitSourceUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gitops/sources/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gitops/sources/:id/access',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', SourcesSourceAccessUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gitops/sources/:id/test',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', SourcesGitSourceUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources/:id/workflows',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gitops/sources/git', sValidator('json', SourcesGitSourceCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/gitops/sources/summary', (c) => { throw new Error('Not implemented') })
  .post('/gitops/sources/test', sValidator('json', SourcesGitSourceCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/gitops/workflows',
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          sort: v.picklist(['name', 'status', 'creationDate', 'lastSyncDate']),
          order: v.picklist(['asc', 'desc']),
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          endpointIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          status: v.picklist(['healthy', 'syncing', 'error', 'paused', 'unknown']),
          type: v.literal('stack'),
          platform: v.picklist(['dockerStandalone', 'dockerSwarm', 'kubernetes']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/workflows/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gitops/workflows/summary', (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const systemHandler = new Hono()
  .get(
    '/system/archives/:archiveKind',
    sValidator(
      'param',
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind',
    sValidator(
      'param',
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind/restore/:archiveRestoreKind',
    sValidator(
      'param',
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
        archiveRestoreKind: v.pipe(
          v.picklist(['latestArchive', 'latestCommit', 'archive ID']),
          v.description(
            'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
          ),
          v.metadata({ examples: ['latestCommit'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/archives/:archiveKind/zip/:commitId',
    sValidator(
      'param',
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
        commitId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/healthcheck', (c) => { throw new Error('Not implemented') })
  .get('/system/info', (c) => { throw new Error('Not implemented') })
  .post('/system/maintenance/purgeSoftware', (c) => { throw new Error('Not implemented') })
  .post('/system/regenerate/policies', (c) => { throw new Error('Not implemented') })
  .post('/system/reload', (c) => { throw new Error('Not implemented') })
  .post('/system/reload/groups', (c) => { throw new Error('Not implemented') })
  .post('/system/reload/techniques', (c) => { throw new Error('Not implemented') })
  .get('/system/status', (c) => { throw new Error('Not implemented') })
  .post('/system/update/policies', (c) => { throw new Error('Not implemented') })

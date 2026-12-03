import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const systemHandler = new Hono()
  .get(
    '/system/archives/:archiveKind',
    sValidator(
      'param',
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind',
    sValidator(
      'param',
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind/restore/:archiveRestoreKind',
    sValidator(
      'param',
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
        archiveRestoreKind: z
          .enum(['latestArchive', 'latestCommit', 'archive ID'])
          .meta({
            description:
              'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
            examples: ['latestCommit'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/archives/:archiveKind/zip/:commitId',
    sValidator(
      'param',
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
        commitId: z.string(),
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

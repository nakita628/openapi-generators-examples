import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const systemHandler = new Hono()
  .get(
    '/system/archives/:archiveKind',
    sValidator(
      'param',
      type({ archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind',
    sValidator(
      'param',
      type({ archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind/restore/:archiveRestoreKind',
    sValidator(
      'param',
      type({
        archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'",
        archiveRestoreKind: type("'latestArchive' | 'latestCommit' | 'archive ID'").describe(
          'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/archives/:archiveKind/zip/:commitId',
    sValidator(
      'param',
      type({
        archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'",
        commitId: 'string',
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

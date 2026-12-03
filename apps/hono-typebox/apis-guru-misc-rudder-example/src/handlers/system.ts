import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const systemHandler = new Hono()
  .get(
    '/system/archives/:archiveKind',
    tbValidator(
      'param',
      Type.Object({
        archiveKind: Type.Union(
          [
            Type.Literal('full'),
            Type.Literal('groups'),
            Type.Literal('rules'),
            Type.Literal('directives'),
            Type.Literal('parameters'),
          ],
          { examples: ['full'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind',
    tbValidator(
      'param',
      Type.Object({
        archiveKind: Type.Union(
          [
            Type.Literal('full'),
            Type.Literal('groups'),
            Type.Literal('rules'),
            Type.Literal('directives'),
            Type.Literal('parameters'),
          ],
          { examples: ['full'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind/restore/:archiveRestoreKind',
    tbValidator(
      'param',
      Type.Object({
        archiveKind: Type.Union(
          [
            Type.Literal('full'),
            Type.Literal('groups'),
            Type.Literal('rules'),
            Type.Literal('directives'),
            Type.Literal('parameters'),
          ],
          { examples: ['full'] },
        ),
        archiveRestoreKind: Type.Union(
          [Type.Literal('latestArchive'), Type.Literal('latestCommit'), Type.Literal('archive ID')],
          {
            description:
              'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
            examples: ['latestCommit'],
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/archives/:archiveKind/zip/:commitId',
    tbValidator(
      'param',
      Type.Object({
        archiveKind: Type.Union(
          [
            Type.Literal('full'),
            Type.Literal('groups'),
            Type.Literal('rules'),
            Type.Literal('directives'),
            Type.Literal('parameters'),
          ],
          { examples: ['full'] },
        ),
        commitId: Type.String(),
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

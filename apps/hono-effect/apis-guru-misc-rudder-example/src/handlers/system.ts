import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const systemHandler = new Hono()
  .get(
    '/system/archives/:archiveKind',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind/restore/:archiveRestoreKind',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
          archiveRestoreKind: Schema.Literals([
            'latestArchive',
            'latestCommit',
            'archive ID',
          ]).annotate({
            description:
              'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
            jsonSchemaExamples: ['latestCommit'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/archives/:archiveKind/zip/:commitId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
          commitId: Schema.String,
        }),
      ),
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

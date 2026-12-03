import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { WorkspaceSchema, WorkspaceExportSchema, NameSearchSchema } from '../components'

export const workspacesHandler = new Hono()
  .post('/workspaces', sValidator('json', Schema.toStandardSchemaV1(WorkspaceSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/unpublish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPassword: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password for the file if it is encrypted.' }),
          ),
          file: Schema.instanceOf(File).annotate({ description: 'The export to import.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceExportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/search',
    sValidator('json', Schema.toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )

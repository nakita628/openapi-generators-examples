import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BackupIdSchema, ErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const backupsHandler = new Hono()
  .get(
    '/backups',
    describeRoute({
      operationId: 'listBackups',
      description:
        'Retrieve a list of all backups for the authenticated user, including their status and metadata.',
      summary: 'Get all backups',
      tags: ['Backups'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A list of all backups.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    backups: Type.Array(
                      Type.Object({
                        id: Type.String(),
                        userId: Type.String(),
                        assetId: Type.Union([Type.String(), Type.Null()]),
                        createdAt: Type.String({ format: 'date-time' }),
                        size: Type.Number(),
                        bookmarkCount: Type.Number(),
                        status: Type.Union([
                          Type.Literal('pending'),
                          Type.Literal('success'),
                          Type.Literal('failure'),
                        ]),
                        errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backups',
    describeRoute({
      operationId: 'createBackup',
      description:
        'Trigger a new full account backup. The backup is created asynchronously — use GET /backups/{backupId} to check its status.',
      summary: 'Trigger a new backup',
      tags: ['Backups'],
      security: [{ bearerAuth: [] }],
      responses: {
        '201': {
          description:
            "Backup creation was triggered. The backup object is returned with a 'pending' status.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    userId: Type.String(),
                    assetId: Type.Union([Type.String(), Type.Null()]),
                    createdAt: Type.String({ format: 'date-time' }),
                    size: Type.Number(),
                    bookmarkCount: Type.Number(),
                    status: Type.Union([
                      Type.Literal('pending'),
                      Type.Literal('success'),
                      Type.Literal('failure'),
                    ]),
                    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backups/:backupId',
    describeRoute({
      operationId: 'getBackup',
      description:
        'Retrieve metadata for a single backup, including its current status (pending, success, or failure).',
      summary: 'Get a single backup',
      tags: ['Backups'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The requested backup.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    userId: Type.String(),
                    assetId: Type.Union([Type.String(), Type.Null()]),
                    createdAt: Type.String({ format: 'date-time' }),
                    size: Type.Number(),
                    bookmarkCount: Type.Number(),
                    status: Type.Union([
                      Type.Literal('pending'),
                      Type.Literal('success'),
                      Type.Literal('failure'),
                    ]),
                    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Backup not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ backupId: BackupIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backups/:backupId',
    describeRoute({
      operationId: 'deleteBackup',
      description: 'Permanently delete a backup and its associated archive file.',
      summary: 'Delete a backup',
      tags: ['Backups'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — the backup was deleted successfully.' },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Backup not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ backupId: BackupIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backups/:backupId/download',
    describeRoute({
      operationId: 'downloadBackup',
      description:
        "Download a completed backup as a zip archive. The backup must have a 'success' status.",
      summary: 'Download a backup',
      tags: ['Backups'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The backup file as a zip archive.',
          content: { 'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Backup not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ backupId: BackupIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )

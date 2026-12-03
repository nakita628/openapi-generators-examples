import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const backupsHandler = new Hono()
  .get(
    '/backups',
    describeRoute({
      operationId: 'listBackups',
      summary: 'List Backups',
      tags: ['Backups'],
      responses: {
        '200': {
          description: 'List of backup files, sorted newest first',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      filename: Schema.String.annotate({
                        description: 'Backup archive filename',
                        jsonSchemaExamples: ['backup-2026-03-15-100005.tar.gz'],
                      }),
                      created: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'File modification time (when the backup was created)',
                      }),
                      size: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'File size in bytes',
                      }),
                      sizeFormatted: Schema.String.annotate({
                        description: 'Human-readable file size',
                        jsonSchemaExamples: ['12.34 MB'],
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have read access to Backups' },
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
      summary: 'Create Backup',
      description:
        'Async. Enqueues a `backup.create` job and returns 202 with the job ID.\nPoll `GET /api/v1/jobs/{jobId}` for completion. The backup includes a\nsanitized database copy with all secrets stripped.\n',
      tags: ['Backups'],
      responses: {
        '202': {
          description: 'Backup job enqueued',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    jobId: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
                    }),
                  }),
                ),
              ),
              example: { jobId: 42 },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have write access to Backups' },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backups/:filename',
    describeRoute({
      operationId: 'downloadBackup',
      summary: 'Download Backup',
      description:
        'Download a backup archive. The local file on disk is full-fidelity, but\nthe downloaded copy is sanitized on the fly so it is safer to share.\nThe following are removed from the downloaded archive:\n\n- Arr instances (URLs, API keys, sync configs, drift state, rename and\n  cleanup history)\n- Notification services (webhook URLs, tokens, history)\n- User accounts and active sessions\n- Personal access tokens for linked databases\n- AI and TMDB API keys\n\nThe local archive on the server is not modified. Restoring the\ndownloaded file on a different host will require re-adding the removed\nitems.\n',
      tags: ['Backups'],
      responses: {
        '200': {
          description: 'Sanitized backup file download',
          headers: {
            'Content-Disposition': {
              schema: { type: 'string' },
              example: 'attachment; filename="backup-2026-03-15-100005.tar.gz"',
            },
          },
          content: {
            'application/gzip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '400': {
          description: 'Invalid filename or path traversal attempt',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Invalid filename' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have read access to Backups' },
            },
          },
        },
        '404': {
          description: 'Backup file not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Backup file not found' },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backups/:filename',
    describeRoute({
      operationId: 'deleteBackup',
      summary: 'Delete Backup',
      tags: ['Backups'],
      responses: {
        '200': {
          description: 'Backup deleted',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid filename or path traversal attempt',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Invalid filename' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have write access to Backups' },
            },
          },
        },
        '404': {
          description: 'Backup file not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Backup file not found' },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backups/upload',
    describeRoute({
      operationId: 'uploadBackup',
      summary: 'Upload Backup',
      description:
        'Only `.tar.gz` files, max 1GB. Archive contents are scanned for path\ntraversal entries (zip slip protection). Files without a `backup-` prefix\nare renamed to `backup-uploaded-{timestamp}.tar.gz`. Duplicates rejected.\n',
      tags: ['Backups'],
      responses: {
        '201': {
          description: 'Backup uploaded',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    filename: Schema.String.annotate({
                      description: 'Stored filename (may differ from upload name)',
                    }),
                    size: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'File size in bytes',
                    }),
                    sizeFormatted: Schema.String.annotate({
                      description: 'Human-readable file size',
                    }),
                  }),
                ),
              ),
              example: {
                filename: 'backup-uploaded-1710504000000.tar.gz',
                size: 12345678,
                sizeFormatted: '11.77 MB',
              },
            },
          },
        },
        '400': {
          description: 'Invalid file (wrong type, too large, zip slip, or duplicate)',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Invalid file type. Only .tar.gz files are allowed.' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have write access to Backups' },
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({
            description: 'The `.tar.gz` backup archive to upload',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backups/settings',
    describeRoute({
      operationId: 'getBackupSettings',
      summary: 'Get Backup Settings',
      tags: ['Backups'],
      responses: {
        '200': {
          description: 'Current backup settings',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    schedule: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).annotate({
                      description: 'How often automatic backups run',
                    }),
                    retentionDays: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(365),
                    ).annotate({ description: 'Days to keep backups before cleanup deletes them' }),
                    enabled: Schema.Boolean.annotate({
                      description: 'Whether automatic backups are enabled',
                    }),
                    includeDatabase: Schema.Boolean.annotate({
                      description: 'Whether to include the database in backups',
                    }),
                    compressionEnabled: Schema.Boolean.annotate({
                      description: 'Whether backup compression is enabled',
                    }),
                  }),
                ),
              ),
              example: {
                schedule: 'daily',
                retentionDays: 30,
                enabled: true,
                includeDatabase: true,
                compressionEnabled: true,
              },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have read access to Backups' },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/backups/settings',
    describeRoute({
      operationId: 'updateBackupSettings',
      summary: 'Update Backup Settings',
      description:
        'Partial update. After saving, backup jobs are rescheduled to match the\nnew settings.\n',
      tags: ['Backups'],
      responses: {
        '200': {
          description: 'Updated backup settings',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    schedule: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).annotate({
                      description: 'How often automatic backups run',
                    }),
                    retentionDays: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(365),
                    ).annotate({ description: 'Days to keep backups before cleanup deletes them' }),
                    enabled: Schema.Boolean.annotate({
                      description: 'Whether automatic backups are enabled',
                    }),
                    includeDatabase: Schema.Boolean.annotate({
                      description: 'Whether to include the database in backups',
                    }),
                    compressionEnabled: Schema.Boolean.annotate({
                      description: 'Whether backup compression is enabled',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid input (bad schedule, retention out of range, empty body)',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'retentionDays must be between 1 and 365' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have write access to Backups' },
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule: Schema.optionalKey(Schema.Literals(['hourly', 'daily', 'weekly', 'monthly'])),
          retentionDays: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(365),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
        }).annotate({ description: 'All fields are optional. Only provided fields are updated.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

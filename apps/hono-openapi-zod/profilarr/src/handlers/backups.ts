import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.array(
                  z.object({
                    filename: z
                      .string()
                      .meta({
                        description: 'Backup archive filename',
                        examples: ['backup-2026-03-15-100005.tar.gz'],
                      }),
                    created: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'File modification time (when the backup was created)',
                      }),
                    size: z.int().meta({ description: 'File size in bytes' }),
                    sizeFormatted: z
                      .string()
                      .meta({ description: 'Human-readable file size', examples: ['12.34 MB'] }),
                  }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  jobId: z
                    .int()
                    .meta({
                      description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
                    }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
          content: { 'application/gzip': { schema: resolver(z.file()) } },
        },
        '400': {
          description: 'Invalid filename or path traversal attempt',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
              ),
              example: { error: 'Backup file not found' },
            },
          },
        },
      },
    }),
    validator('param', z.object({ filename: z.string() })),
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
              schema: resolver(z.object({ success: z.boolean().meta({ examples: [true] }) })),
            },
          },
        },
        '400': {
          description: 'Invalid filename or path traversal attempt',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
              ),
              example: { error: 'Backup file not found' },
            },
          },
        },
      },
    }),
    validator('param', z.object({ filename: z.string() })),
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
                z.object({
                  filename: z
                    .string()
                    .meta({ description: 'Stored filename (may differ from upload name)' }),
                  size: z.int().meta({ description: 'File size in bytes' }),
                  sizeFormatted: z.string().meta({ description: 'Human-readable file size' }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
              ),
              example: { error: 'API key does not have write access to Backups' },
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({ file: z.file().meta({ description: 'The `.tar.gz` backup archive to upload' }) }),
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
                z.object({
                  schedule: z
                    .enum(['hourly', 'daily', 'weekly', 'monthly'])
                    .meta({ description: 'How often automatic backups run' }),
                  retentionDays: z
                    .int()
                    .min(1)
                    .max(365)
                    .meta({ description: 'Days to keep backups before cleanup deletes them' }),
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether automatic backups are enabled' }),
                  includeDatabase: z
                    .boolean()
                    .meta({ description: 'Whether to include the database in backups' }),
                  compressionEnabled: z
                    .boolean()
                    .meta({ description: 'Whether backup compression is enabled' }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  schedule: z
                    .enum(['hourly', 'daily', 'weekly', 'monthly'])
                    .meta({ description: 'How often automatic backups run' }),
                  retentionDays: z
                    .int()
                    .min(1)
                    .max(365)
                    .meta({ description: 'Days to keep backups before cleanup deletes them' }),
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether automatic backups are enabled' }),
                  includeDatabase: z
                    .boolean()
                    .meta({ description: 'Whether to include the database in backups' }),
                  compressionEnabled: z
                    .boolean()
                    .meta({ description: 'Whether backup compression is enabled' }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid input (bad schedule, retention out of range, empty body)',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
              ),
              example: { error: 'API key does not have write access to Backups' },
            },
          },
        },
      },
    }),
    validator(
      'json',
      z
        .object({
          schedule: z.enum(['hourly', 'daily', 'weekly', 'monthly']).exactOptional(),
          retentionDays: z.int().min(1).max(365).exactOptional(),
          enabled: z.boolean().exactOptional(),
        })
        .meta({ description: 'All fields are optional. Only provided fields are updated.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

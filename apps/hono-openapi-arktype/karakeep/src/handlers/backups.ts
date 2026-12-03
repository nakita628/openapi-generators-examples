import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BackupIdSchema, ErrorSchema } from '../components'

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
                type({
                  backups: type(
                    type({
                      id: 'string',
                      userId: 'string',
                      assetId: 'string | null',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      size: 'number',
                      bookmarkCount: 'number',
                      status: "'pending' | 'success' | 'failure'",
                      'errorMessage?': 'string | null',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
                type({
                  id: 'string',
                  userId: 'string',
                  assetId: 'string | null',
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  size: 'number',
                  bookmarkCount: 'number',
                  status: "'pending' | 'success' | 'failure'",
                  'errorMessage?': 'string | null',
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
                type({
                  id: 'string',
                  userId: 'string',
                  assetId: 'string | null',
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  size: 'number',
                  bookmarkCount: 'number',
                  status: "'pending' | 'success' | 'failure'",
                  'errorMessage?': 'string | null',
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Backup not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ backupId: BackupIdSchema })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Backup not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ backupId: BackupIdSchema })),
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
          content: { 'application/zip': { schema: resolver(type('File')) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Backup not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ backupId: BackupIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

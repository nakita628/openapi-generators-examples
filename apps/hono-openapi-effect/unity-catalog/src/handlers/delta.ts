import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeltaCommitSchema,
  DeltaCommitResponseSchema,
  DeltaGetCommitsSchema,
  DeltaGetCommitsResponseSchema,
} from '../components'

export const deltaHandler = new Hono()
  .get(
    '/delta/preview/commits',
    describeRoute({
      operationId: 'getCommits',
      tags: ['DeltaCommits'],
      summary:
        'List unbackfilled Delta table commits.\nWARNING: This API is experimental and may change in future versions.\n',
      description:
        'List all the unbackfilled Delta commits that are currently being tracked by the UC coordinator.\nIf no commits are being tracked in the specific version range (from start_version to an optional end_version),\nit will return an empty list.\nWARNING: This API is experimental and may change in future versions.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeltaGetCommitsResponseSchema)),
            },
          },
        },
        '400': {
          description:
            "Bad request or Invalid Argument. Example: table_uri in the request doesn't match the existing table_uri for the table.\n",
        },
        '401': {
          description: 'Unauthorized. Authentication credentials are missing or incorrect.',
        },
        '403': {
          description:
            'Forbidden. The user does not have the necessary permissions to perform this action.',
        },
        '404': { description: 'Not Found. The specified table does not exist.' },
        '500': {
          description: 'Internal Server Error. An unexpected error occurred on the server.',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeltaGetCommitsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/delta/preview/commits',
    describeRoute({
      tags: ['DeltaCommits'],
      summary:
        'Commit changes to a specified Delta table.\nThe server has a limit defined in config on how many unbackfilled commits it can hold.\nClients are expected to do active backfill of the commit after committing to UC. So in\nmost cases the number of unbackfilled commits should be close to zero or one. But if\nclients misbehave and unbackfilled commits accumulate beyond the limit, server will\nreject further commits until more backfill is done.\nReplaying an already-accepted commit (same version and file-name) is an idempotent no-op\nthat returns 200, so a client that lost the response can safely resend.\nWARNING: This API is experimental and may change in future versions.\n',
      operationId: 'commit',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeltaCommitResponseSchema)),
            },
          },
        },
        '400': {
          description:
            "Bad request or Invalid Argument. Example: Commit version is not expected (e.g., latest_table_version +1) \nor Latest backfilled version exceeds the last commit version or table_uri in the request doesn't match the \nexisting table_uri for the table.\n",
        },
        '401': {
          description: 'Unauthorized. Authentication credentials are missing or incorrect.',
        },
        '403': {
          description:
            'Forbidden. The user does not have the necessary permissions to perform this action.',
        },
        '404': { description: 'Not Found. The specified table does not exist.' },
        '409': {
          description:
            'Conflict. Indicates that a different commit with the same version already exists.',
        },
        '429': {
          description:
            'The maximum number of unbackfilled commits per table has been reached. Please backfill some commits before retrying.',
        },
        '500': {
          description: 'Internal Server Error. An unexpected error occurred on the server.',
        },
        '501': { description: 'Not Implemented. The requested functionality is not supported.' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeltaCommitSchema)),
    (c) => { throw new Error('Not implemented') },
  )

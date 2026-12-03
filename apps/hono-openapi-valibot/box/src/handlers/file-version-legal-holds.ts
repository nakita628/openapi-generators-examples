import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  FileVersionLegalHoldSchema,
  FileVersionLegalHoldsSchema,
} from '../components'

export const fileVersionLegalHoldsHandler = new Hono()
  .get(
    '/file_version_legal_holds/:file_version_legal_hold_id',
    describeRoute({
      operationId: 'get_file_version_legal_holds_id',
      summary: 'Get file version legal hold',
      description:
        'Retrieves information about the legal hold policies\nassigned to a file version.',
      responses: {
        '200': {
          description: 'Returns the legal hold policy assignments for the file version.',
          content: { 'application/json': { schema: resolver(FileVersionLegalHoldSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['File version legal holds'],
    }),
    validator('param', v.object({ file_version_legal_hold_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_legal_holds',
    describeRoute({
      operationId: 'get_file_version_legal_holds',
      summary: 'List file version legal holds',
      description:
        'Get a list of file versions on legal hold for a legal hold\nassignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions for this policy ID.\n\nInstead, this API will only return file versions held in the legacy\narchitecture. Two new endpoints will available to request any file versions\nheld in the new architecture.\n\nFor file versions held in the new architecture, the `GET\n/legal_hold_policy_assignments/:id/file_versions_on_hold` API can be used to\nreturn all past file versions available for this policy assignment, and the\n`GET /legal_hold_policy_assignments/:id/files_on_hold` API can be used to\nreturn any current (latest) versions of a file under legal hold.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.\n\nOnce the re-architecture is completed this API will be deprecated.',
      responses: {
        '200': {
          description:
            'Returns the list of file version legal holds for a specific legal\nhold policy.',
          content: { 'application/json': { schema: resolver(FileVersionLegalHoldsSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['File version legal holds'],
    }),
    validator(
      'query',
      v.object({
        policy_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

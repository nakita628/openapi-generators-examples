import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  FileVersionLegalHoldSchema,
  FileVersionLegalHoldsSchema,
} from '../components'

export const fileVersionLegalHoldsHandler = new Hono()
  .get(
    '/file_version_legal_holds',
    describeRoute({
      description:
        'Get a list of file versions on legal hold for a legal hold\nassignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions for this policy ID.\n\nInstead, this API will only return file versions held in the legacy\narchitecture. Two new endpoints will available to request any file versions\nheld in the new architecture.\n\nFor file versions held in the new architecture, the `GET\n/legal_hold_policy_assignments/:id/file_versions_on_hold` API can be used to\nreturn all past file versions available for this policy assignment, and the\n`GET /legal_hold_policy_assignments/:id/files_on_hold` API can be used to\nreturn any current (latest) versions of a file under legal hold.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.\n\nOnce the re-architecture is completed this API will be deprecated.',
      operationId: 'get_file_version_legal_holds',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileVersionLegalHoldsSchema) } },
          description:
            'Returns the list of file version legal holds for a specific legal\nhold policy.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List file version legal holds',
      tags: ['File version legal holds'],
    }),
    validator(
      'query',
      type({
        policy_id: 'string',
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_legal_holds/:file_version_legal_hold_id',
    describeRoute({
      description:
        'Retrieves information about the legal hold policies\nassigned to a file version.',
      operationId: 'get_file_version_legal_holds_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileVersionLegalHoldSchema) } },
          description: 'Returns the legal hold policy assignments for the file version.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get file version legal hold',
      tags: ['File version legal holds'],
    }),
    validator('param', type({ file_version_legal_hold_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AttachmentSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

export const attachmentsHandler = new Hono()
  .get(
    '/attachments',
    describeRoute({
      operationId: 'get-attachments',
      summary: 'Get attachments',
      tags: ['users'],
      description: 'Fetch metadata on files uploaded by the requesting user.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'attachments?': type(AttachmentSchema)
                      .array()
                      .describe(
                        'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
                      ),
                    'upload_space_used?': type('number.integer').describe(
                      'The total size of all files uploaded by users in the organization,\nin bytes.\n',
                    ),
                    '+': 'reject',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attachments/:attachment_id',
    describeRoute({
      operationId: 'remove-attachment',
      summary: 'Delete an attachment',
      tags: ['users'],
      description:
        'Delete an uploaded file given its attachment ID.\n\nNote that uploaded files that have been referenced in at least\none message are automatically deleted once the last message\ncontaining a link to them is deleted (whether directly or via\na [message retention policy](/help/message-retention-policy)).\n\nUploaded files that are never used in a message are\nautomatically deleted a few weeks after being uploaded.\n\nAttachment IDs can be contained from [GET /attachments](/api/get-attachments).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'A typical failed JSON response for when the `attachment_id` is invalid\n',
                  ),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Error.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'A typical failed JSON response for when the user is not logged in:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        attachment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

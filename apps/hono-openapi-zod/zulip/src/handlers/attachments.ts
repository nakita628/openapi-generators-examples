import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      attachments: z
                        .array(AttachmentSchema)
                        .meta({
                          description:
                            'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
                        })
                        .exactOptional(),
                      upload_space_used: z
                        .int()
                        .meta({
                          description:
                            'The total size of all files uploaded by users in the organization,\nin bytes.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          result: 'success',
                          msg: '',
                          attachments: [
                            {
                              id: 1,
                              name: '166050.jpg',
                              path_id: '2/ce/DfOkzwdg_IwlrN3myw3KGtiJ/166050.jpg',
                              size: 571946,
                              create_time: 1588145417,
                              message_ids: [102, 103],
                            },
                          ],
                          upload_space_used: 571946,
                        },
                      ],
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
                z.xor([
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A typical failed JSON response for when the `attachment_id` is invalid\n',
                        examples: [
                          { result: 'error', msg: 'Invalid attachment', code: 'BAD_REQUEST' },
                        ],
                      }),
                  ),
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Error.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'A typical failed JSON response for when the user is not logged in:\n',
                      examples: [
                        {
                          code: 'UNAUTHORIZED',
                          result: 'error',
                          msg: 'Not logged in: API authentication or user session required',
                        },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        attachment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

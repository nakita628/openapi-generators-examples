import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        attachments: v.pipe(
                          v.array(AttachmentSchema),
                          v.description(
                            'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
                          ),
                        ),
                        upload_space_used: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The total size of all files uploaded by users in the organization,\nin bytes.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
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
                ]),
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
                v.union([
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for when the `attachment_id` is invalid\n',
                      ),
                      v.metadata({
                        examples: [
                          { result: 'error', msg: 'Invalid attachment', code: 'BAD_REQUEST' },
                        ],
                      }),
                    ),
                  ]),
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
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when the user is not logged in:\n',
                    ),
                    v.metadata({
                      examples: [
                        {
                          code: 'UNAUTHORIZED',
                          result: 'error',
                          msg: 'Not logged in: API authentication or user session required',
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachmentSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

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
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        attachments: Type.Optional(
                          Type.Array(AttachmentSchema, {
                            description:
                              'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
                          }),
                        ),
                        upload_space_used: Type.Optional(
                          Type.Integer({
                            description:
                              'The total size of all files uploaded by users in the organization,\nin bytes.\n',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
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
                      },
                    ),
                  ]),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'A typical failed JSON response for when the `attachment_id` is invalid\n',
                        examples: [
                          { result: 'error', msg: 'Invalid attachment', code: 'BAD_REQUEST' },
                        ],
                      }),
                    ]),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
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
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          attachment_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

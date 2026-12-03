import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AttachmentCompactSchema,
  AttachmentResponseSchema,
  EmptyResponseSchema,
  BadGatewayResponse,
  BadRequestResponse,
  ForbiddenResponse,
  GatewayTimeoutResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  PaymentRequiredResponse,
  ServiceUnavailableResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const attachmentsHandler = new Hono()
  .get(
    '/attachments',
    describeRoute({
      description:
        'Returns the compact records for all attachments on the object.\n\nThere are three possible `parent` values for this request: `project`, `project_brief`, and `task`. For a project, an attachment refers to a file uploaded to the "Key resources" section in the project Overview. For a project brief, an attachment refers to inline files in the project brief itself. For a task, an attachment refers to a file directly associated to that task.',
      operationId: 'getAttachmentsForObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(AttachmentCompactSchema).exactOptional() }),
              ),
            },
          },
          description: "Successfully retrieved the specified object's attachments.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get attachments from an object',
      tags: ['Attachments'],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attachments',
    describeRoute({
      description:
        'Upload an attachment.\n\nThis method uploads an attachment on an object and returns the compact\nrecord for the created attachment object. This is possible by either:\n\n- Providing the URL of the external resource being attached, or\n- Downloading the file content first and then uploading it as any other attachment. Note that it is not possible to attach\nfiles from third party services such as Dropbox, Box, Vimeo & Google Drive via the API\n\nThe 100MB size limit on attachments in Asana is enforced on this endpoint.\n\nThis endpoint expects a multipart/form-data encoded request containing the full contents of the file to be uploaded.\n\nRequests made should follow the HTTP/1.1 specification that line\nterminators are of the form `CRLF` or `\\r\\n` outlined\n[here](http://www.w3.org/Protocols/HTTP/1.1/draft-ietf-http-v11-spec-01#Basic-Rules) in order for the server to reliably and properly handle the request.',
      operationId: 'createAttachmentForObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: AttachmentResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully uploaded the attachment to the parent object.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Upload an attachment',
      tags: ['Attachments'],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        connect_to_app: z
          .stringbool()
          .meta({
            description:
              '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
          })
          .exactOptional(),
        file: z.file().meta({ description: 'Required for `asana` attachments.\n' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the external resource being attached. Required for attachments of type `external`.\n',
          })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Required identifier of the parent task, project, or project_brief, as a string.\n',
          })
          .exactOptional(),
        resource_subtype: z
          .enum(['asana', 'dropbox', 'gdrive', 'onedrive', 'box', 'vimeo', 'external'])
          .meta({
            description:
              'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
            examples: ['external'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The URL of the external resource being attached. Required for attachments of type `external`.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attachments/:attachment_gid',
    describeRoute({
      description: 'Get the full record for a single attachment.',
      operationId: 'getAttachment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: AttachmentResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully retrieved the record for a single attachment.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '424': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '501': BadGatewayResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
      summary: 'Get an attachment',
      tags: ['Attachments'],
    }),
    validator('param', z.object({ attachment_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attachments/:attachment_gid',
    describeRoute({
      description: 'Deletes a specific, existing attachment.\n\nReturns an empty data record.',
      operationId: 'deleteAttachment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully deleted the specified attachment.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Delete an attachment',
      tags: ['Attachments'],
    }),
    validator('param', z.object({ attachment_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

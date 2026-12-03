import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'data?': type(AttachmentCompactSchema).array() })),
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
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
        parent: 'string',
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
            'application/json': { schema: resolver(type({ 'data?': AttachmentResponseSchema })) },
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
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'form',
      type({
        'connect_to_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
          ),
        'file?': type('File').describe('Required for `asana` attachments.\n'),
        'name?': type('string').describe(
          'The name of the external resource being attached. Required for attachments of type `external`.\n',
        ),
        'parent?': type('string').describe(
          'Required identifier of the parent task, project, or project_brief, as a string.\n',
        ),
        'resource_subtype?': type(
          "'asana' | 'dropbox' | 'gdrive' | 'onedrive' | 'box' | 'vimeo' | 'external'",
        ).describe(
          'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
        ),
        'url?': type('string').describe(
          'The URL of the external resource being attached. Required for attachments of type `external`.\n',
        ),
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
            'application/json': { schema: resolver(type({ 'data?': AttachmentResponseSchema })) },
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
    validator('param', type({ attachment_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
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
    validator('param', type({ attachment_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

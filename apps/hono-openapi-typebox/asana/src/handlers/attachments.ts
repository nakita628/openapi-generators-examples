import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachmentCompactSchema,
  AttachmentResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  InternalServerErrorResponse,
  BadGatewayResponse,
  ServiceUnavailableResponse,
  GatewayTimeoutResponse,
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
    '/attachments/:attachment_gid',
    describeRoute({
      summary: 'Get an attachment',
      description:
        '<b>Required scope: </b><code>attachments:read</code>\n\nGet the full record for a single attachment.',
      tags: ['Attachments'],
      operationId: 'getAttachment',
      responses: {
        '200': {
          description: 'Successfully retrieved the record for a single attachment.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(AttachmentResponseSchema) })),
              ),
            },
          },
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
      security: [{ personalAccessToken: [] }, { oauth2: ['attachments:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ attachment_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('connected_to_app'),
                Type.Literal('created_at'),
                Type.Literal('download_url'),
                Type.Literal('host'),
                Type.Literal('name'),
                Type.Literal('parent'),
                Type.Literal('parent.created_by'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('permanent_url'),
                Type.Literal('resource_subtype'),
                Type.Literal('size'),
                Type.Literal('view_url'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attachments/:attachment_gid',
    describeRoute({
      summary: 'Delete an attachment',
      description:
        '<b>Required scope: </b><code>attachments:delete</code>\n\nDeletes a specific, existing attachment.\n\nReturns an empty data record.',
      tags: ['Attachments'],
      operationId: 'deleteAttachment',
      responses: {
        '200': {
          description: 'Successfully deleted the specified attachment.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['attachments:delete'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ attachment_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attachments',
    describeRoute({
      summary: 'Get attachments from an object',
      description:
        '<b>Required scope: </b><code>attachments:read</code>\n\nReturns the compact records for all attachments on the object.\nThere are three possible `parent` values for this request: `project`, `project_brief`, and `task`. For a project, an attachment refers to a file uploaded to the "Key resources" section in the project Overview. For a project brief, an attachment refers to inline files in the project brief itself. For a task, an attachment refers to a file directly associated to that task.\n\nNote that within the Asana app, inline images in the task description do not appear in the index of image thumbnails nor as stories in the task. However, requests made to `GET /attachments` for a task will return all of the images in the task, including inline images.',
      tags: ['Attachments'],
      operationId: 'getAttachmentsForObject',
      responses: {
        '200': {
          description: "Successfully retrieved the specified object's attachments.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(AttachmentCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['attachments:read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          parent: Type.String(),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('connected_to_app'),
                Type.Literal('created_at'),
                Type.Literal('download_url'),
                Type.Literal('host'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('parent'),
                Type.Literal('parent.created_by'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('path'),
                Type.Literal('permanent_url'),
                Type.Literal('resource_subtype'),
                Type.Literal('size'),
                Type.Literal('uri'),
                Type.Literal('view_url'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attachments',
    describeRoute({
      summary: 'Upload an attachment',
      description:
        '<b>Required scope: </b><code>attachments:write</code>\n\nUpload an attachment.\n\nThis method uploads an attachment on an object and returns the compact\nrecord for the created attachment object. This is possible by either:\n\n- Providing the URL of the external resource being attached, or\n- Downloading the file content first and then uploading it as any other attachment. Note that it is not possible to attach\nfiles from third party services such as Dropbox, Box, Vimeo & Google Drive via the API\n\nThe 100MB size limit on attachments in Asana is enforced on this endpoint.\n\nThis endpoint expects a multipart/form-data encoded request containing the full contents of the file to be uploaded.\n\nRequests made should follow the HTTP/1.1 specification that line\nterminators are of the form `CRLF` or `\\r\\n` outlined\n[here](http://www.w3.org/Protocols/HTTP/1.1/draft-ietf-http-v11-spec-01#Basic-Rules) in order for the server to reliably and properly handle the request.\n\nFor file names that contain non-ASCII characters, the file name should be URL-encoded. For example, a file named `résumé.pdf` should be encoded as\n`r%C3%A9sum%C3%A9.pdf` and the `filename` parameter in the `Content-Disposition` header should be set to the encoded file name.\n\nBelow is an example of a cURL request with the `Content-Disposition` header:\n\n```\nexport ASANA_PAT="<YOUR_ASANA_PERSONAL_ACCESS_TOKEN>"\nexport PARENT_ID="<PARENT_GID>"\nexport ENCODED_NAME="r%C3%A9sum%C3%A9.pdf"\ncurl --location \'https://app.asana.com/api/1.0/attachments\' \\\n  --header \'Content-Type: multipart/form-data\' \\\n  --header \'Accept: application/json\' \\\n  --header "Authorization: Bearer $ASANA_PAT" \\\n  --form "parent=$PARENT_ID" \\\n  --form "file=@/Users/exampleUser/Downloads/résumé.pdf;headers=\\"Content-Disposition: form-data; name="file"; filename="$ENCODED_NAME.pdf"; filename*=UTF-8\'\'$ENCODED_NAME.pdf\\""\n```',
      tags: ['Attachments'],
      operationId: 'createAttachmentForObject',
      responses: {
        '200': {
          description: 'Successfully uploaded the attachment to the parent object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(AttachmentResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['attachments:write'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('connected_to_app'),
                Type.Literal('created_at'),
                Type.Literal('download_url'),
                Type.Literal('host'),
                Type.Literal('name'),
                Type.Literal('parent'),
                Type.Literal('parent.created_by'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('permanent_url'),
                Type.Literal('resource_subtype'),
                Type.Literal('size'),
                Type.Literal('view_url'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          resource_subtype: Type.Optional(
            Type.Union([Type.Literal('asana'), Type.Literal('external')], {
              description:
                'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
              examples: ['external'],
            }),
          ),
          file: Type.Optional(Type.String({ description: 'Required for `asana` attachments.\n' })),
          parent: Type.String({
            description:
              'Required identifier of the parent task, project, or project_brief, as a string.\n',
          }),
          url: Type.Optional(
            Type.String({
              description:
                'The URL of the external resource being attached. Required for attachments of type `external`.\n',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                'The name of the external resource being attached. Required for attachments of type `external`.\n',
            }),
          ),
          connect_to_app: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

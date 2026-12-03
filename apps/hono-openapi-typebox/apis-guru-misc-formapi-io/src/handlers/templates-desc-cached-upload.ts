import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthenticationErrorSchema } from '../components'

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

export const templatesDescCachedUploadHandler = new Hono().post(
  '/templates?desc=cached_upload',
  describeRoute({
    operationId: 'createPDFTemplateFromUpload',
    responses: {
      '201': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  allow_additional_properties: false,
                  description: null,
                  document_filename: 'fw8ben-presigned.pdf',
                  document_processed: false,
                  document_state: 'pending',
                  document_url: '/uploads/test/cache/b6903dbfb15c13bbad1444c35064df9e',
                  editable_submissions: false,
                  expiration_interval: 'days',
                  expire_after: 7,
                  expire_submissions: false,
                  id: 'tpl_000000000000000004',
                  locked: false,
                  name: 'Test Template Presigned',
                  page_count: 0,
                  page_dimensions: null,
                  parent_folder_id: null,
                  path: '/',
                  permanent_document_url: null,
                  public_submissions: false,
                  public_web_form: false,
                  redirect_url: null,
                  slack_webhook_url: null,
                  template_type: 'pdf',
                  webhook_url: null,
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  allow_additional_properties: Type.Boolean(),
                  description: Type.Union([Type.String(), Type.Null()]),
                  editable_submissions: Type.Boolean(),
                  expiration_interval: Type.Optional(
                    Type.Union([
                      Type.Literal('minutes'),
                      Type.Literal('hours'),
                      Type.Literal('days'),
                    ]),
                  ),
                  expire_after: Type.Optional(Type.Number()),
                  expire_submissions: Type.Boolean(),
                  id: Type.String(),
                  locked: Type.Boolean(),
                  name: Type.Union([Type.String(), Type.Null()]),
                  parent_folder_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  path: Type.Optional(Type.String()),
                  public_submissions: Type.Boolean(),
                  public_web_form: Type.Boolean(),
                  redirect_url: Type.Union([Type.String(), Type.Null()]),
                  slack_webhook_url: Type.Union([Type.String(), Type.Null()]),
                  template_type: Type.String(),
                  webhook_url: Type.Union([Type.String(), Type.Null()]),
                  page_dimensions: Type.Unknown(),
                }),
              ),
            ),
          },
        },
        description: 'returns a pending template',
      },
      '401': {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'Unauthorized' } } },
            schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
          },
        },
        description: 'authentication failed',
      },
    },
    security: [{ api_token_basic: [] }],
    summary: 'Create a new PDF template from a cached presign upload',
    tags: ['PDF'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          template: Type.Object({
            allow_additional_properties: Type.Optional(Type.Boolean()),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            document: Type.Optional(
              Type.Object({
                id: Type.String(),
                metadata: Type.Object({
                  filename: Type.String(),
                  mime_type: Type.Literal('application/pdf'),
                  size: Type.Integer(),
                }),
                storage: Type.Literal('cache'),
              }),
            ),
            editable_submissions: Type.Optional(Type.Boolean()),
            expiration_interval: Type.Optional(
              Type.Union([Type.Literal('minutes'), Type.Literal('hours'), Type.Literal('days')]),
            ),
            expire_after: Type.Optional(Type.Number()),
            expire_submissions: Type.Optional(Type.Boolean()),
            footer_html: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            header_html: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            html: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            name: Type.Union([Type.String(), Type.Null()]),
            public_submissions: Type.Optional(Type.Boolean()),
            public_web_form: Type.Optional(Type.Boolean()),
            redirect_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            scss: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            slack_webhook_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            template_type: Type.Optional(Type.Union([Type.Literal('pdf'), Type.Literal('html')])),
            webhook_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          }),
        },
        {
          examples: [
            {
              template: {
                document: {
                  id: 'b6903dbfb15c13bbad1444c35064df9e',
                  metadata: {
                    filename: 'fw8ben-presigned.pdf',
                    mime_type: 'application/pdf',
                    size: 5885,
                  },
                  storage: 'cache',
                },
                name: 'Test Template Presigned',
              },
            },
          ],
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

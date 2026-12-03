import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticationErrorSchema,
  ErrorSchema,
  InvalidRequestSchema,
  SubmissionSchema,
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

export const templatesHandler = new Hono()
  .get(
    '/templates',
    describeRoute({
      operationId: 'listTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      allow_additional_properties: false,
                      description: null,
                      document_filename: 'test-document.pdf',
                      document_processed: true,
                      document_state: 'pending',
                      document_url: '/uploads/test/store/templates/test/test-document.pdf',
                      editable_submissions: false,
                      expiration_interval: 'days',
                      expire_after: 7,
                      expire_submissions: true,
                      id: 'tpl_000000000000000011',
                      locked: false,
                      name: 'Sub Template 1',
                      page_count: 3,
                      page_dimensions: [
                        [612, 792],
                        [792, 612],
                        [612, 792],
                      ],
                      parent_folder_id: 'fld_000000000000000001',
                      path: '/Folder',
                      permanent_document_url:
                        'http://app.docspring.local/templates/tpl_000000000000000011/original_pdf?token=123456789abcdef',
                      public_submissions: false,
                      public_web_form: false,
                      redirect_url: null,
                      slack_webhook_url: null,
                      template_type: 'pdf',
                      webhook_url: null,
                    },
                    {
                      allow_additional_properties: false,
                      description: null,
                      document_filename: null,
                      document_processed: false,
                      document_state: 'pending',
                      document_url: null,
                      editable_submissions: false,
                      expiration_interval: 'days',
                      expire_after: 7,
                      expire_submissions: true,
                      id: 'tpl_000000000000000003',
                      locked: false,
                      name: 'Template 3',
                      page_count: 1,
                      page_dimensions: null,
                      parent_folder_id: null,
                      path: '/',
                      permanent_document_url: null,
                      public_submissions: false,
                      public_web_form: false,
                      redirect_url: null,
                      slack_webhook_url: null,
                      template_type: 'html',
                      webhook_url: null,
                    },
                    {
                      allow_additional_properties: false,
                      description: null,
                      document_filename: 'test-document.pdf',
                      document_processed: true,
                      document_state: 'pending',
                      document_url: '/uploads/test/store/templates/test/test-document.pdf',
                      editable_submissions: false,
                      expiration_interval: 'days',
                      expire_after: 7,
                      expire_submissions: true,
                      id: 'tpl_000000000000000002',
                      locked: false,
                      name: 'Template 2',
                      page_count: 3,
                      page_dimensions: [
                        [612, 792],
                        [792, 612],
                        [612, 792],
                      ],
                      parent_folder_id: null,
                      path: '/',
                      permanent_document_url:
                        'http://app.docspring.local/templates/tpl_000000000000000002/original_pdf?token=123456789abcdef',
                      public_submissions: false,
                      public_web_form: false,
                      redirect_url: null,
                      slack_webhook_url: null,
                      template_type: 'pdf',
                      webhook_url: null,
                    },
                    {
                      allow_additional_properties: false,
                      description: null,
                      document_filename: 'blank_pdf.pdf',
                      document_processed: true,
                      document_state: 'processed',
                      document_url:
                        '/uploads/test/store/acc_000000000000000001/templates/tpl_000000000000000001/document/original-0000000000.pdf',
                      editable_submissions: false,
                      expiration_interval: 'days',
                      expire_after: 7,
                      expire_submissions: true,
                      id: 'tpl_000000000000000001',
                      locked: false,
                      name: 'Template 1',
                      page_count: 1,
                      page_dimensions: [[612, 792]],
                      parent_folder_id: null,
                      path: '/',
                      permanent_document_url:
                        'http://app.docspring.local/templates/tpl_000000000000000001/original_pdf?token=123456789abcdef',
                      public_submissions: false,
                      public_web_form: false,
                      redirect_url: null,
                      slack_webhook_url: null,
                      template_type: 'pdf',
                      webhook_url: null,
                    },
                  ],
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      allow_additional_properties: Type.Boolean(),
                      description: Type.Union([Type.String(), Type.Null()]),
                      document_url: Type.Union([Type.String(), Type.Null()]),
                      editable_submissions: Type.Boolean(),
                      expiration_interval: Type.Union([
                        Type.Literal('minutes'),
                        Type.Literal('hours'),
                        Type.Literal('days'),
                      ]),
                      expire_after: Type.Number(),
                      expire_submissions: Type.Boolean(),
                      id: Type.String(),
                      locked: Type.Boolean(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      page_dimensions: Type.Union([
                        Type.Array(Type.Array(Type.Number(), { minItems: 2, maxItems: 2 })),
                        Type.Null(),
                      ]),
                      parent_folder_id: Type.Union([Type.String(), Type.Null()]),
                      path: Type.String(),
                      permanent_document_url: Type.Union([Type.String(), Type.Null()]),
                      public_submissions: Type.Boolean(),
                      public_web_form: Type.Boolean(),
                      redirect_url: Type.Union([Type.String(), Type.Null()]),
                      slack_webhook_url: Type.Union([Type.String(), Type.Null()]),
                      template_type: Type.String(),
                      webhook_url: Type.Union([Type.String(), Type.Null()]),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'enumerate all templates',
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
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'filter templates by invalid folder id',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Get a list of all templates',
      tags: ['PDF'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          parent_folder_id: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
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
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    describeRoute({
      operationId: 'createPDFTemplate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allow_additional_properties: false,
                    description: null,
                    document_filename: 'fw8ben.pdf',
                    document_processed: false,
                    document_state: 'pending',
                    document_url: '/cache/cached_upload.pdf',
                    editable_submissions: false,
                    expiration_interval: 'days',
                    expire_after: 7,
                    expire_submissions: false,
                    id: 'tpl_000000000000000004',
                    locked: false,
                    name: 'Test Template',
                    page_count: 0,
                    page_dimensions: null,
                    parent_folder_id: 'fld_000000000000000001',
                    path: '/Folder',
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
      summary: 'Create a new PDF template with a form POST file upload',
      tags: ['PDF'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          'template[document]': Type.String({ examples: ['<Uploaded File>'] }),
          'template[name]': Type.String({ examples: ['Test Template'] }),
          'template[parent_folder_id]': Type.Optional(
            Type.String({ examples: ['fld_000000000000000001'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id',
    describeRoute({
      operationId: 'getTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allow_additional_properties: false,
                    description: null,
                    document_filename: 'blank_pdf.pdf',
                    document_processed: true,
                    document_state: 'processed',
                    document_url:
                      '/uploads/test/store/acc_000000000000000001/templates/tpl_000000000000000001/document/original-0000000000.pdf',
                    editable_submissions: false,
                    expiration_interval: 'days',
                    expire_after: 7,
                    expire_submissions: true,
                    id: 'tpl_000000000000000001',
                    locked: false,
                    name: 'Template 1',
                    page_count: 1,
                    page_dimensions: [[612, 792]],
                    parent_folder_id: null,
                    path: '/',
                    permanent_document_url:
                      'http://app.docspring.local/templates/tpl_000000000000000001/original_pdf?token=123456789abcdef',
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
                    document_url: Type.Union([Type.String(), Type.Null()]),
                    editable_submissions: Type.Boolean(),
                    expiration_interval: Type.Union([
                      Type.Literal('minutes'),
                      Type.Literal('hours'),
                      Type.Literal('days'),
                    ]),
                    expire_after: Type.Number(),
                    expire_submissions: Type.Boolean(),
                    id: Type.String(),
                    locked: Type.Boolean(),
                    name: Type.Union([Type.String(), Type.Null()]),
                    page_dimensions: Type.Union([
                      Type.Array(Type.Array(Type.Number(), { minItems: 2, maxItems: 2 })),
                      Type.Null(),
                    ]),
                    parent_folder_id: Type.Union([Type.String(), Type.Null()]),
                    path: Type.String(),
                    permanent_document_url: Type.Union([Type.String(), Type.Null()]),
                    public_submissions: Type.Boolean(),
                    public_web_form: Type.Boolean(),
                    redirect_url: Type.Union([Type.String(), Type.Null()]),
                    slack_webhook_url: Type.Union([Type.String(), Type.Null()]),
                    template_type: Type.String(),
                    webhook_url: Type.Union([Type.String(), Type.Null()]),
                  }),
                ),
              ),
            },
          },
          description: 'template found',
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
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Template not found.', status: 'error' } } },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'template not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Check the status of an uploaded template',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_id',
    describeRoute({
      operationId: 'updateTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { status: 'success' } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(Type.Array(Type.String())),
                    status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
                  }),
                ),
              ),
            },
          },
          description: 'update template success',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Update a Template',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            template: Type.Object({
              allow_additional_properties: Type.Optional(Type.Boolean()),
              description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              editable_submissions: Type.Optional(Type.Boolean()),
              expiration_interval: Type.Optional(
                Type.Union([Type.Literal('minutes'), Type.Literal('hours'), Type.Literal('days')]),
              ),
              expire_after: Type.Optional(Type.Number()),
              expire_submissions: Type.Optional(Type.Boolean()),
              footer_html: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              header_html: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              html: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              public_submissions: Type.Optional(Type.Boolean()),
              public_web_form: Type.Optional(Type.Boolean()),
              redirect_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              scss: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              slack_webhook_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              webhook_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            }),
          },
          {
            examples: [
              {
                template: {
                  footer_html: 'updated footer',
                  header_html: 'updated header',
                  html: 'updated html',
                  scss: 'updated scss',
                },
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_id/add_fields',
    describeRoute({
      operationId: 'addFieldsToTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { new_field_ids: [4, 5, 6, 7, 99, 8], status: 'success' } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(Type.Array(Type.String())),
                    new_field_ids: Type.Optional(Type.Array(Type.Integer())),
                    status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
                  }),
                ),
              ),
            },
          },
          description: 'add fields success',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      "The property '#/fields/0' did not contain a required property of 'page'",
                      "The property '#/fields/1/page' did not have a minimum value of 1, inclusively",
                      'The property \'#/fields/5\' contains additional properties ["unknown_property"] outside of the schema when none are allowed',
                      'The property \'#/fields/6/displayType\' value "unknown display type" did not match one of the following values: text, check, qrcode, barcode, image, shape',
                      'The property \'#/fields/6/type\' value "unknown type" did not match one of the following values: string, number, boolean, date, address, country, email, url, image, signature, barcode, combined',
                      "The property '#/fields/6' did not contain a required property of 'page'",
                      "The property '#/fields/7/width' of type string did not match the following type: number",
                      "The property '#/fields/8/height' did not have a minimum value of 0, inclusively",
                      "The property '#/fields/8/width' did not have a minimum value of 0, inclusively",
                      "The property '#/fields/8/x' did not have a minimum value of 0, inclusively",
                      "The property '#/fields/8/y' did not have a minimum value of 0, inclusively",
                      'The property \'#/fields/2/id\' value "1" is already taken by another field',
                      'The property \'#/fields/2/page\' value "5" did not have a maximum value of 3, inclusively (Template has 3 pages)',
                      'The property \'#/fields/3/page\' value "4" did not have a maximum value of 3, inclusively (Template has 3 pages)',
                    ],
                    status: 'error',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(Type.Array(Type.String())),
                    new_field_ids: Type.Optional(Type.Array(Type.Integer())),
                    status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
                  }),
                ),
              ),
            },
          },
          description: 'add fields error',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Add new fields to a Template',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            fields: Type.Array(
              Type.Object(
                {
                  alignment: Type.Optional(
                    Type.Union([
                      Type.Literal('left'),
                      Type.Literal('center'),
                      Type.Literal('right'),
                    ]),
                  ),
                  autoCalculateMaxLength: Type.Optional(Type.Boolean()),
                  backgroundColor: Type.Optional(Type.String()),
                  backgroundColorFieldName: Type.Optional(Type.String()),
                  backgroundColorFieldRequired: Type.Optional(Type.Boolean()),
                  barcodeSymbology: Type.Optional(Type.String()),
                  bold: Type.Optional(Type.Boolean()),
                  characterSpacing: Type.Optional(Type.Number()),
                  checkCharacter: Type.Optional(
                    Type.Union([
                      Type.Literal('&#10003;'),
                      Type.Literal('&#10004;'),
                      Type.Literal('&#10006;'),
                      Type.Literal('&#10007;'),
                      Type.Literal('&#10008;'),
                    ]),
                  ),
                  checkColor: Type.Optional(Type.String()),
                  checkColorFieldName: Type.Optional(Type.String()),
                  checkColorFieldRequired: Type.Optional(Type.Boolean()),
                  color: Type.Optional(Type.String()),
                  colorFieldName: Type.Optional(Type.String()),
                  colorFieldRequired: Type.Optional(Type.Boolean()),
                  comb: Type.Optional(Type.Boolean()),
                  combNumberOfCells: Type.Optional(Type.Number({ minimum: 0 })),
                  combValueOffset: Type.Optional(Type.Number()),
                  combinedFieldFormat: Type.Optional(Type.String()),
                  combinedFieldNames: Type.Optional(Type.String()),
                  combinedFieldSeparator: Type.Optional(Type.String()),
                  combinedFieldType: Type.Optional(Type.String()),
                  condition: Type.Optional(Type.String()),
                  currency: Type.Optional(Type.Boolean()),
                  dateTimeFormat: Type.Optional(Type.String()),
                  decimalPlaces: Type.Optional(Type.Number({ minimum: 0 })),
                  default: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  displayType: Type.Optional(
                    Type.Union([
                      Type.Literal('text'),
                      Type.Literal('check'),
                      Type.Literal('qrcode'),
                      Type.Literal('barcode'),
                      Type.Literal('image'),
                      Type.Literal('shape'),
                    ]),
                  ),
                  exclusiveMaximum: Type.Optional(Type.Boolean()),
                  exclusiveMinimum: Type.Optional(Type.Boolean()),
                  falseText: Type.Optional(Type.String()),
                  fontSize: Type.Optional(Type.Number({ minimum: 0 })),
                  height: Type.Optional(Type.Number({ minimum: 0 })),
                  hidden: Type.Optional(Type.Boolean()),
                  id: Type.Optional(Type.Number({ minimum: 0 })),
                  imageGravity: Type.Optional(
                    Type.Union([
                      Type.Literal('NorthWest'),
                      Type.Literal('North'),
                      Type.Literal('NorthEast'),
                      Type.Literal('West'),
                      Type.Literal('Center'),
                      Type.Literal('East'),
                      Type.Literal('SouthWest'),
                      Type.Literal('South'),
                      Type.Literal('SouthEast'),
                    ]),
                  ),
                  imageScaleType: Type.Optional(
                    Type.Union([
                      Type.Literal('fit'),
                      Type.Literal('fill'),
                      Type.Literal('stretch'),
                    ]),
                  ),
                  includeTime: Type.Optional(Type.Boolean()),
                  integer: Type.Optional(Type.Boolean()),
                  invertBooleanCondition: Type.Optional(Type.Boolean()),
                  maxLength: Type.Optional(Type.Number()),
                  maximum: Type.Optional(Type.Number()),
                  metadata: Type.Optional(Type.String()),
                  minLength: Type.Optional(Type.Number()),
                  minimum: Type.Optional(Type.Number()),
                  multiline: Type.Optional(Type.Boolean()),
                  multilineLines: Type.Optional(Type.Number({ minimum: 0 })),
                  name: Type.String(),
                  numberConditionRangeExclusiveMax: Type.Optional(Type.Boolean()),
                  numberConditionRangeExclusiveMin: Type.Optional(Type.Boolean()),
                  numberConditionRangeMax: Type.Optional(Type.Number()),
                  numberConditionRangeMin: Type.Optional(Type.Number()),
                  numberConditionType: Type.Optional(
                    Type.Union([
                      Type.Literal('equals'),
                      Type.Literal('range'),
                      Type.Literal('gte'),
                      Type.Literal('gt'),
                      Type.Literal('lte'),
                      Type.Literal('lt'),
                    ]),
                  ),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                  optionList: Type.Optional(Type.String()),
                  overflow: Type.Optional(
                    Type.Union([Type.Literal('shrink_to_fit'), Type.Literal('truncate')]),
                  ),
                  page: Type.Number({ minimum: 1 }),
                  placeholder: Type.Optional(Type.String()),
                  qrcodeColor: Type.Optional(Type.String()),
                  qrcodeColorFieldName: Type.Optional(Type.String()),
                  qrcodeColorFieldRequired: Type.Optional(Type.Boolean()),
                  required: Type.Optional(Type.Boolean()),
                  rotation: Type.Optional(Type.Number({ minimum: 0, maximum: 360 })),
                  shapeBorderColor: Type.Optional(Type.String()),
                  shapeBorderColorFieldName: Type.Optional(Type.String()),
                  shapeBorderColorFieldRequired: Type.Optional(Type.Boolean()),
                  shapeBorderWidth: Type.Optional(Type.Number({ minimum: 0 })),
                  shapeFillColor: Type.Optional(Type.String()),
                  shapeFillColorFieldName: Type.Optional(Type.String()),
                  shapeFillColorFieldRequired: Type.Optional(Type.Boolean()),
                  shapeType: Type.Optional(
                    Type.Union([
                      Type.Literal('square'),
                      Type.Literal('rectangle'),
                      Type.Literal('circle'),
                      Type.Literal('ellipse'),
                    ]),
                  ),
                  signatureAllowDraw: Type.Optional(Type.Boolean()),
                  signatureAllowType: Type.Optional(Type.Boolean()),
                  static: Type.Optional(Type.Boolean()),
                  strikethrough: Type.Optional(Type.Boolean()),
                  stringConditionType: Type.Optional(
                    Type.Union([
                      Type.Literal('equals'),
                      Type.Literal('contains'),
                      Type.Literal('starts_with'),
                      Type.Literal('ends_with'),
                      Type.Literal('regex'),
                    ]),
                  ),
                  title: Type.Optional(Type.String()),
                  trueText: Type.Optional(Type.String()),
                  type: Type.Optional(
                    Type.Union([
                      Type.Literal('string'),
                      Type.Literal('number'),
                      Type.Literal('boolean'),
                      Type.Literal('date'),
                      Type.Literal('address'),
                      Type.Literal('country'),
                      Type.Literal('email'),
                      Type.Literal('url'),
                      Type.Literal('image'),
                      Type.Literal('signature'),
                      Type.Literal('barcode'),
                      Type.Literal('combined'),
                    ]),
                  ),
                  typeface: Type.Optional(Type.String()),
                  uppercase: Type.Optional(Type.Boolean()),
                  vAlignment: Type.Optional(
                    Type.Union([
                      Type.Literal('bottom'),
                      Type.Literal('center'),
                      Type.Literal('top'),
                    ]),
                  ),
                  width: Type.Optional(Type.Number({ minimum: 0 })),
                  x: Type.Optional(Type.Number({ minimum: 0 })),
                  y: Type.Optional(Type.Number({ minimum: 0 })),
                },
                { additionalProperties: false },
              ),
            ),
          },
          {
            examples: [
              {
                fields: [
                  { name: 'new_field1', page: 1 },
                  {
                    default: 'default text',
                    displayType: 'text',
                    name: 'new_field2',
                    overflow: 'truncate',
                    page: 1,
                    rotation: 10,
                    type: 'string',
                  },
                  {
                    displayType: 'text',
                    integer: true,
                    name: 'new_field3',
                    page: 2,
                    rotation: 0,
                    type: 'number',
                  },
                  {
                    displayType: 'text',
                    integer: true,
                    name: 'new_field4',
                    page: 3,
                    rotation: 0,
                    type: 'number',
                  },
                  {
                    displayType: 'text',
                    height: 50,
                    id: 99,
                    integer: true,
                    name: 'new_field5',
                    page: 2,
                    rotation: 0,
                    type: 'number',
                    width: 150,
                    x: 20,
                    y: 60,
                  },
                  {
                    description: 'updated description for existing field',
                    displayType: 'text',
                    height: 50,
                    integer: true,
                    maximum: 100,
                    minimum: 10,
                    name: 'first_name',
                    page: 1,
                    rotation: 0,
                    type: 'number',
                    width: 150,
                    x: 40,
                    y: 60,
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/copy',
    describeRoute({
      operationId: 'copyTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allow_additional_properties: false,
                    description: null,
                    document_filename: 'blank_pdf.pdf',
                    document_processed: true,
                    document_state: 'processed',
                    document_url:
                      '/uploads/test/store/acc_000000000000000001/templates/tpl_00000000000000new1/document/original-0000000000.pdf',
                    editable_submissions: false,
                    expiration_interval: 'days',
                    expire_after: 7,
                    expire_submissions: true,
                    id: 'tpl_00000000000000new1',
                    locked: false,
                    name: 'Copied Template Name',
                    page_count: 1,
                    page_dimensions: [[612, 792]],
                    parent_folder_id: 'fld_000000000000000001',
                    path: '/Folder',
                    permanent_document_url:
                      'http://app.docspring.local/templates/tpl_00000000000000new1/original_pdf?token=123456789abcdef',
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
                    document_url: Type.Union([Type.String(), Type.Null()]),
                    editable_submissions: Type.Boolean(),
                    expiration_interval: Type.Union([
                      Type.Literal('minutes'),
                      Type.Literal('hours'),
                      Type.Literal('days'),
                    ]),
                    expire_after: Type.Number(),
                    expire_submissions: Type.Boolean(),
                    id: Type.String(),
                    locked: Type.Boolean(),
                    name: Type.Union([Type.String(), Type.Null()]),
                    page_dimensions: Type.Union([
                      Type.Array(Type.Array(Type.Number(), { minItems: 2, maxItems: 2 })),
                      Type.Null(),
                    ]),
                    parent_folder_id: Type.Union([Type.String(), Type.Null()]),
                    path: Type.String(),
                    permanent_document_url: Type.Union([Type.String(), Type.Null()]),
                    public_submissions: Type.Boolean(),
                    public_web_form: Type.Boolean(),
                    redirect_url: Type.Union([Type.String(), Type.Null()]),
                    slack_webhook_url: Type.Union([Type.String(), Type.Null()]),
                    template_type: Type.String(),
                    webhook_url: Type.Union([Type.String(), Type.Null()]),
                  }),
                ),
              ),
            },
          },
          description: 'copy template success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { error: 'Could not find parent folder MISSING_ID', status: 'error' },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'folder not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Copy a Template',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { name: Type.Optional(Type.String()), parent_folder_id: Type.String() },
          {
            examples: [
              { name: 'Copied Template Name', parent_folder_id: 'fld_000000000000000001' },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/move',
    describeRoute({
      operationId: 'moveTemplateToFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allow_additional_properties: false,
                    description: null,
                    document_filename: 'blank_pdf.pdf',
                    document_processed: true,
                    document_state: 'processed',
                    document_url:
                      '/uploads/test/store/acc_000000000000000001/templates/tpl_000000000000000001/document/original-0000000000.pdf',
                    editable_submissions: false,
                    expiration_interval: 'days',
                    expire_after: 7,
                    expire_submissions: true,
                    id: 'tpl_000000000000000001',
                    locked: false,
                    name: 'Template 1',
                    page_count: 1,
                    page_dimensions: [[612, 792]],
                    parent_folder_id: 'fld_000000000000000001',
                    path: '/Folder',
                    permanent_document_url:
                      'http://app.docspring.local/templates/tpl_000000000000000001/original_pdf?token=123456789abcdef',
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
                    document_url: Type.Union([Type.String(), Type.Null()]),
                    editable_submissions: Type.Boolean(),
                    expiration_interval: Type.Union([
                      Type.Literal('minutes'),
                      Type.Literal('hours'),
                      Type.Literal('days'),
                    ]),
                    expire_after: Type.Number(),
                    expire_submissions: Type.Boolean(),
                    id: Type.String(),
                    locked: Type.Boolean(),
                    name: Type.Union([Type.String(), Type.Null()]),
                    page_dimensions: Type.Union([
                      Type.Array(Type.Array(Type.Number(), { minItems: 2, maxItems: 2 })),
                      Type.Null(),
                    ]),
                    parent_folder_id: Type.Union([Type.String(), Type.Null()]),
                    path: Type.String(),
                    permanent_document_url: Type.Union([Type.String(), Type.Null()]),
                    public_submissions: Type.Boolean(),
                    public_web_form: Type.Boolean(),
                    redirect_url: Type.Union([Type.String(), Type.Null()]),
                    slack_webhook_url: Type.Union([Type.String(), Type.Null()]),
                    template_type: Type.String(),
                    webhook_url: Type.Union([Type.String(), Type.Null()]),
                  }),
                ),
              ),
            },
          },
          description: 'move template success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { error: 'Could not find parent folder MISSING_ID', status: 'error' },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'folder not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Move Template to folder',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { parent_folder_id: Type.String() },
          { examples: [{ parent_folder_id: 'fld_000000000000000001' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/schema',
    describeRoute({
      operationId: 'getTemplateSchema',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    $schema: 'http://json-schema.org/draft-04/schema#',
                    additionalProperties: false,
                    definitions: {},
                    description: 'JSON Schema generated by DocSpring.com',
                    id: 'https://api.docspring.com/api/v1/templates/tpl_000000000000000001/schema.json',
                    properties: {
                      first_name: { title: 'First Name', type: 'string' },
                      last_name: { title: 'Last Name', type: 'string' },
                      phone_number: { title: 'Phone Number', type: ['string', 'null'] },
                    },
                    required: ['first_name', 'last_name'],
                    title: 'Template 1',
                    type: 'object',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      $schema: Type.Optional(Type.String({ format: 'uri' })),
                      additionalProperties: Type.Optional(Type.Boolean()),
                      definitions: Type.Optional(Type.Object({}, { default: {} })),
                      description: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      properties: Type.Optional(Type.Object({})),
                      required: Type.Optional(Type.Array(Type.Any())),
                      title: Type.Optional(Type.String()),
                      type: Type.Optional(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'template found',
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
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Template not found.', status: 'error' } } },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'template not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Fetch the JSON schema for a template',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/submissions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    limit: 50,
                    next_cursor: 'sub_list_000014',
                    submissions: [
                      {
                        actions: [],
                        batch_id: null,
                        data: {
                          first_name: 'John C. D. Rom Laserdisk F. Scott Fitzgerald',
                          last_name: 'Smith',
                          phone_number: '+11234567890',
                        },
                        data_requests: [],
                        download_url: 'https://example.com/submissions/submission.pdf',
                        editable: false,
                        expired: false,
                        expires_at: '2020-10-27T13:00:00Z',
                        id: 'sub_list_000011',
                        json_schema_errors: [],
                        metadata: { qux: 'abc', user_id: 42 },
                        password: null,
                        pdf_hash:
                          'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                        permanent_download_url:
                          'http://app.docspring.local/submissions/sub_list_000011/download',
                        processed_at: '2020-05-14T02:00:00Z',
                        referrer: null,
                        source: 'api',
                        state: 'processed',
                        template_id: 'tpl_000000000000000002',
                        test: false,
                        truncated_text: { first_name: ['F. Scott Fitzgerald'] },
                      },
                      {
                        actions: [],
                        batch_id: null,
                        data: {
                          first_name: 'John C. D. Rom Laserdisk F. Scott Fitzgerald',
                          last_name: 'Smith',
                          phone_number: '+11234567890',
                        },
                        data_requests: [],
                        download_url: 'https://example.com/submissions/submission.pdf',
                        editable: false,
                        expired: false,
                        expires_at: '2020-10-27T13:00:00Z',
                        id: 'sub_list_000012',
                        json_schema_errors: [],
                        metadata: { qux: 'abc', user_id: 42 },
                        password: null,
                        pdf_hash:
                          'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                        permanent_download_url:
                          'http://app.docspring.local/submissions/sub_list_000012/download',
                        processed_at: '2020-05-14T02:00:00Z',
                        referrer: null,
                        source: 'api',
                        state: 'processed',
                        template_id: 'tpl_000000000000000002',
                        test: false,
                        truncated_text: { first_name: ['F. Scott Fitzgerald'] },
                      },
                      {
                        actions: [],
                        batch_id: null,
                        data: {
                          first_name: 'John C. D. Rom Laserdisk F. Scott Fitzgerald',
                          last_name: 'Smith',
                          phone_number: '+11234567890',
                        },
                        data_requests: [],
                        download_url: 'https://example.com/submissions/submission.pdf',
                        editable: false,
                        expired: false,
                        expires_at: '2020-10-27T13:00:00Z',
                        id: 'sub_list_000013',
                        json_schema_errors: [],
                        metadata: { qux: 'abc', user_id: 42 },
                        password: null,
                        pdf_hash:
                          'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                        permanent_download_url:
                          'http://app.docspring.local/submissions/sub_list_000013/download',
                        processed_at: '2020-05-14T02:00:00Z',
                        referrer: null,
                        source: 'api',
                        state: 'processed',
                        template_id: 'tpl_000000000000000002',
                        test: false,
                        truncated_text: { first_name: ['F. Scott Fitzgerald'] },
                      },
                      {
                        actions: [],
                        batch_id: null,
                        data: {
                          first_name: 'John C. D. Rom Laserdisk F. Scott Fitzgerald',
                          last_name: 'Smith',
                          phone_number: '+11234567890',
                        },
                        data_requests: [],
                        download_url: 'https://example.com/submissions/submission.pdf',
                        editable: false,
                        expired: false,
                        expires_at: '2020-10-27T13:00:00Z',
                        id: 'sub_list_000014',
                        json_schema_errors: [],
                        metadata: { qux: 'abc', user_id: 42 },
                        password: null,
                        pdf_hash:
                          'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                        permanent_download_url:
                          'http://app.docspring.local/submissions/sub_list_000014/download',
                        processed_at: '2020-05-14T02:00:00Z',
                        referrer: null,
                        source: 'api',
                        state: 'processed',
                        template_id: 'tpl_000000000000000002',
                        test: false,
                        truncated_text: { first_name: ['F. Scott Fitzgerald'] },
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    limit: Type.Number(),
                    next_cursor: Type.Union([Type.String(), Type.Null()]),
                    submissions: Type.Array(SubmissionSchema),
                  }),
                ),
              ),
            },
          },
          description: 'listing submissions',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'invalid template id',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'List all submissions for a given template',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_after: Type.Optional(Type.String()),
          created_before: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          include_data: Type.Optional(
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
  .post(
    '/templates/:template_id/submissions',
    describeRoute({
      operationId: 'generatePDF',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    status: 'success',
                    submission: {
                      actions: [],
                      batch_id: null,
                      data_requests: [],
                      download_url: null,
                      editable: null,
                      expired: false,
                      expires_at: null,
                      id: 'sub_000000000000000001',
                      json_schema_errors: [],
                      metadata: { bar: 'baz', foo: 123 },
                      password: null,
                      pdf_hash: null,
                      permanent_download_url: null,
                      processed_at: null,
                      state: 'pending',
                      template_id: 'tpl_000000000000000001',
                      test: false,
                      truncated_text: {},
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(Type.Array(Type.String())),
                    status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
                    submission: SubmissionSchema,
                  }),
                ),
              ),
            },
          },
          description: 'submission created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error:
                      'There was a problem with the JSON you submitted: unexpected character at line 1, column 25 in \'{ "first_name": "John", last_name: "Smith" }',
                    status: 'error',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'invalid JSON',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: { value: { error: 'Invalid API token secret', status: 'error' } },
              },
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      "Your submission data did not contain a required property of 'last_name'",
                    ],
                    status: 'error',
                    submission: {
                      actions: [],
                      batch_id: null,
                      data_requests: [],
                      download_url: null,
                      editable: null,
                      expired: false,
                      expires_at: null,
                      id: 'sub_000000000000000001',
                      json_schema_errors: [
                        "Your submission data did not contain a required property of 'last_name'",
                      ],
                      metadata: { bar: 'baz', foo: 123 },
                      password: null,
                      pdf_hash: null,
                      permanent_download_url: null,
                      processed_at: null,
                      state: 'invalid_data',
                      template_id: 'tpl_000000000000000001',
                      test: false,
                      truncated_text: {},
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(InvalidRequestSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Generates a new PDF',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            css: Type.Optional(Type.String()),
            data: Type.Object({}),
            data_requests: Type.Optional(
              Type.Array(
                Type.Object({
                  auth_phone_number_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_provider: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_second_factor_type: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('phone_number'),
                      Type.Literal('totp'),
                      Type.Literal('mobile_push'),
                      Type.Literal('security_key'),
                      Type.Literal('fingerprint'),
                    ]),
                  ),
                  auth_session_id_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_session_started_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_type: Type.Union([
                    Type.Literal('none'),
                    Type.Literal('password'),
                    Type.Literal('oauth'),
                    Type.Literal('email_link'),
                    Type.Literal('phone_number'),
                    Type.Literal('ldap'),
                    Type.Literal('saml'),
                  ]),
                  auth_user_id_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_username_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  email: Type.Union([Type.String(), Type.Null()]),
                  fields: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
                  metadata: Type.Optional(Type.Object({})),
                  name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  order: Type.Optional(Type.Integer()),
                }),
              ),
            ),
            expires_in: Type.Optional(Type.Integer()),
            field_overrides: Type.Optional(Type.Object({})),
            html: Type.Optional(Type.String()),
            metadata: Type.Optional(Type.Object({})),
            password: Type.Optional(Type.String()),
            test: Type.Optional(Type.Boolean()),
          },
          {
            examples: [
              {
                data: { first_name: 'John', last_name: 'Smith', phone_number: '+11234567890' },
                expires_in: 300,
                metadata: { bar: 'baz', foo: 123 },
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/submissions/batch',
    describeRoute({
      operationId: 'batchGeneratePdfV1',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      status: 'success',
                      submission: {
                        actions: [],
                        batch_id: null,
                        data_requests: [],
                        download_url: null,
                        editable: null,
                        expired: false,
                        expires_at: null,
                        id: 'sub_000000000000000001',
                        json_schema_errors: [],
                        metadata: { submission_number: 1 },
                        password: null,
                        pdf_hash: null,
                        permanent_download_url: null,
                        processed_at: null,
                        state: 'pending',
                        template_id: 'tpl_000000000000000001',
                        test: false,
                        truncated_text: {},
                      },
                    },
                    {
                      status: 'success',
                      submission: {
                        actions: [],
                        batch_id: null,
                        data_requests: [],
                        download_url: null,
                        editable: null,
                        expired: false,
                        expires_at: null,
                        id: 'sub_000000000000000002',
                        json_schema_errors: [],
                        metadata: { submission_number: 2 },
                        password: null,
                        pdf_hash: null,
                        permanent_download_url: null,
                        processed_at: null,
                        state: 'pending',
                        template_id: 'tpl_000000000000000001',
                        test: false,
                        truncated_text: {},
                      },
                    },
                  ],
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      errors: Type.Optional(Type.Array(Type.String())),
                      status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
                      submission: SubmissionSchema,
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'submissions created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error:
                      'There was a problem with the JSON you submitted: unexpected character at line 1, column 25 in \'{ "first_name": "John", last_name: "Smith" }',
                    status: 'error',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'invalid JSON',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      errors: [
                        "Your submission data did not contain a required property of 'last_name'",
                      ],
                      status: 'error',
                      submission: {
                        actions: [],
                        batch_id: null,
                        data_requests: [],
                        download_url: null,
                        editable: null,
                        expired: false,
                        expires_at: null,
                        id: 'sub_000000000000000001',
                        json_schema_errors: [
                          "Your submission data did not contain a required property of 'last_name'",
                        ],
                        metadata: { submission_number: 1 },
                        password: null,
                        pdf_hash: null,
                        permanent_download_url: null,
                        processed_at: null,
                        state: 'invalid_data',
                        template_id: 'tpl_000000000000000001',
                        test: false,
                        truncated_text: {},
                      },
                    },
                    {
                      errors: [
                        "Your submission data did not contain a required property of 'first_name'",
                      ],
                      status: 'error',
                      submission: {
                        actions: [],
                        batch_id: null,
                        data_requests: [],
                        download_url: null,
                        editable: null,
                        expired: false,
                        expires_at: null,
                        id: 'sub_000000000000000002',
                        json_schema_errors: [
                          "Your submission data did not contain a required property of 'first_name'",
                        ],
                        metadata: { submission_number: 2 },
                        password: null,
                        pdf_hash: null,
                        permanent_download_url: null,
                        processed_at: null,
                        state: 'invalid_data',
                        template_id: 'tpl_000000000000000001',
                        test: false,
                        truncated_text: {},
                      },
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(InvalidRequestSchema))),
            },
          },
          description: 'invalid requests',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Generates multiple PDFs',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            css: Type.Optional(Type.String()),
            data: Type.Object({}),
            data_requests: Type.Optional(
              Type.Array(
                Type.Object({
                  auth_phone_number_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_provider: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_second_factor_type: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('phone_number'),
                      Type.Literal('totp'),
                      Type.Literal('mobile_push'),
                      Type.Literal('security_key'),
                      Type.Literal('fingerprint'),
                    ]),
                  ),
                  auth_session_id_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_session_started_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_type: Type.Union([
                    Type.Literal('none'),
                    Type.Literal('password'),
                    Type.Literal('oauth'),
                    Type.Literal('email_link'),
                    Type.Literal('phone_number'),
                    Type.Literal('ldap'),
                    Type.Literal('saml'),
                  ]),
                  auth_user_id_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  auth_username_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  email: Type.Union([Type.String(), Type.Null()]),
                  fields: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
                  metadata: Type.Optional(Type.Object({})),
                  name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  order: Type.Optional(Type.Integer()),
                }),
              ),
            ),
            html: Type.Optional(Type.String()),
            metadata: Type.Optional(Type.Object({})),
            test: Type.Optional(Type.Boolean()),
          },
          {
            examples: [
              [
                {
                  data: { first_name: 'Johnny', last_name: 'Smith' },
                  metadata: { submission_number: 1 },
                },
                {
                  data: { first_name: 'Jane', last_name: 'Doe' },
                  metadata: { submission_number: 2 },
                },
              ],
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id?full=true',
    describeRoute({
      operationId: 'getFullTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allow_additional_properties: false,
                    defaults: {
                      characterSpacing: 0,
                      checkColor: '444444',
                      color: '444444',
                      dateFormat: '%m/%d/%Y',
                      dateTimeFormat: '%m/%d/%Y %H:%M:%S',
                      fontSize: 11,
                      opacity: 1,
                      shapeBorderColor: '4A90E2',
                      typeface: 'Helvetica',
                    },
                    demo: false,
                    description: null,
                    document_filename: 'blank_pdf.pdf',
                    document_md5: '1c32d785398e3a7eaab0e9b876903cc6',
                    document_parse_error: false,
                    document_processed: true,
                    document_state: 'processed',
                    document_url:
                      '/uploads/test/store/acc_000000000000000001/templates/tpl_000000000000000001/document/original-0000000000.pdf',
                    editable_submissions: false,
                    embed_domains: null,
                    encrypt_pdfs: false,
                    encrypt_pdfs_password: null,
                    expiration_interval: 'days',
                    expire_after: 7,
                    expire_submissions: true,
                    field_order: [[1, 2, 3]],
                    fields: {
                      '1': {
                        displayType: 'text',
                        height: 80,
                        name: 'first_name',
                        width: 200,
                        x: 0,
                        y: 0,
                      },
                      '2': {
                        displayType: 'text',
                        height: 80,
                        name: 'last_name',
                        width: 200,
                        x: 0,
                        y: 100,
                      },
                      '3': {
                        displayType: 'text',
                        height: 80,
                        name: 'phone_number',
                        width: 200,
                        x: 0,
                        y: 200,
                      },
                    },
                    first_template: false,
                    footer_html: null,
                    header_html: null,
                    html: null,
                    html_engine_options: {
                      format: 'Letter',
                      landscape: false,
                      marginBottom: '1in',
                      marginLeft: '1in',
                      marginRight: '1in',
                      marginTop: '1in',
                      scale: 1,
                    },
                    id: 'tpl_000000000000000001',
                    locked: false,
                    name: 'Template 1',
                    page_count: 1,
                    page_dimensions: [[612, 792]],
                    parent_folder_id: null,
                    path: '/',
                    permanent_document_url:
                      'http://app.docspring.local/templates/tpl_000000000000000001/original_pdf?token=123456789abcdef',
                    public_submissions: false,
                    public_web_form: false,
                    redirect_url: null,
                    scss: null,
                    shared_field_data: {
                      first_name: {
                        fieldCount: 1,
                        name: 'first_name',
                        required: true,
                        type: 'string',
                      },
                      last_name: {
                        fieldCount: 1,
                        name: 'last_name',
                        required: true,
                        type: 'string',
                      },
                      phone_number: {
                        fieldCount: 1,
                        name: 'phone_number',
                        required: false,
                        type: 'string',
                      },
                    },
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
                    defaults: Type.Object({
                      color: Type.Union([Type.String(), Type.Null()]),
                      fontSize: Type.Number(),
                      typeface: Type.String(),
                    }),
                    demo: Type.Boolean(),
                    description: Type.Union([Type.String(), Type.Null()]),
                    document_filename: Type.Union([Type.String(), Type.Null()]),
                    document_md5: Type.Union([Type.String(), Type.Null()]),
                    document_parse_error: Type.Boolean(),
                    document_processed: Type.Boolean(),
                    document_state: Type.String(),
                    document_url: Type.Union([Type.String(), Type.Null()]),
                    editable_submissions: Type.Boolean(),
                    embed_domains: Type.Union([Type.Array(Type.String()), Type.Null()]),
                    encrypt_pdfs: Type.Boolean(),
                    encrypt_pdfs_password: Type.Union([Type.String(), Type.Null()]),
                    expiration_interval: Type.Union([
                      Type.Literal('minutes'),
                      Type.Literal('hours'),
                      Type.Literal('days'),
                    ]),
                    expire_after: Type.Number(),
                    expire_submissions: Type.Boolean(),
                    field_order: Type.Array(Type.Array(Type.Number())),
                    fields: Type.Object({}),
                    first_template: Type.Boolean(),
                    footer_html: Type.Union([Type.String(), Type.Null()]),
                    header_html: Type.Union([Type.String(), Type.Null()]),
                    html: Type.Union([Type.String(), Type.Null()]),
                    id: Type.String(),
                    locked: Type.Boolean(),
                    name: Type.Union([Type.String(), Type.Null()]),
                    page_count: Type.Number(),
                    page_dimensions: Type.Union([
                      Type.Array(Type.Array(Type.Number(), { minItems: 2, maxItems: 2 })),
                      Type.Null(),
                    ]),
                    parent_folder_id: Type.Union([Type.String(), Type.Null()]),
                    path: Type.String(),
                    permanent_document_url: Type.Union([Type.String(), Type.Null()]),
                    public_submissions: Type.Boolean(),
                    public_web_form: Type.Boolean(),
                    redirect_url: Type.Union([Type.String(), Type.Null()]),
                    scss: Type.Union([Type.String(), Type.Null()]),
                    shared_field_data: Type.Object({}),
                    slack_webhook_url: Type.Union([Type.String(), Type.Null()]),
                    template_type: Type.String(),
                    webhook_url: Type.Union([Type.String(), Type.Null()]),
                  }),
                ),
              ),
            },
          },
          description: 'template found',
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
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Template not found.', status: 'error' } } },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'template not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Fetch the full template attributes',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )

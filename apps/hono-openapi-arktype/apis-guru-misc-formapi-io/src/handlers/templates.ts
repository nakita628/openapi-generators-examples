import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AuthenticationErrorSchema,
  ErrorSchema,
  InvalidRequestSchema,
  SubmissionSchema,
} from '../components'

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
                type(
                  type({
                    allow_additional_properties: 'boolean',
                    description: 'string | null',
                    document_url: 'string | null',
                    editable_submissions: 'boolean',
                    expiration_interval: "'minutes' | 'hours' | 'days'",
                    expire_after: 'number',
                    expire_submissions: 'boolean',
                    id: 'string',
                    locked: 'boolean',
                    name: 'string | null',
                    page_dimensions: type(
                      type(type('number[]').and(type('unknown[] == 2'))).array(),
                    ).or('null'),
                    parent_folder_id: 'string | null',
                    path: 'string',
                    permanent_document_url: 'string | null',
                    public_submissions: 'boolean',
                    public_web_form: 'boolean',
                    redirect_url: 'string | null',
                    slack_webhook_url: 'string | null',
                    template_type: 'string',
                    webhook_url: 'string | null',
                  }),
                ).array(),
              ),
            },
          },
          description: 'enumerate all templates',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'filter templates by invalid folder id',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Get a list of all templates',
      tags: ['PDF'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'parent_folder_id?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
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
                type({
                  allow_additional_properties: 'boolean',
                  description: 'string | null',
                  editable_submissions: 'boolean',
                  'expiration_interval?': "'minutes' | 'hours' | 'days'",
                  'expire_after?': 'number',
                  expire_submissions: 'boolean',
                  id: 'string',
                  locked: 'boolean',
                  name: 'string | null',
                  'parent_folder_id?': 'string | null',
                  'path?': 'string',
                  public_submissions: 'boolean',
                  public_web_form: 'boolean',
                  redirect_url: 'string | null',
                  slack_webhook_url: 'string | null',
                  template_type: 'string',
                  webhook_url: 'string | null',
                  page_dimensions: 'unknown',
                }),
              ),
            },
          },
          description: 'returns a pending template',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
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
      type({
        'template[document]': 'File',
        'template[name]': 'string',
        'template[parent_folder_id]?': 'string',
      }),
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
                type({
                  allow_additional_properties: 'boolean',
                  description: 'string | null',
                  document_url: 'string | null',
                  editable_submissions: 'boolean',
                  expiration_interval: "'minutes' | 'hours' | 'days'",
                  expire_after: 'number',
                  expire_submissions: 'boolean',
                  id: 'string',
                  locked: 'boolean',
                  name: 'string | null',
                  page_dimensions: type(
                    type(type('number[]').and(type('unknown[] == 2'))).array(),
                  ).or('null'),
                  parent_folder_id: 'string | null',
                  path: 'string',
                  permanent_document_url: 'string | null',
                  public_submissions: 'boolean',
                  public_web_form: 'boolean',
                  redirect_url: 'string | null',
                  slack_webhook_url: 'string | null',
                  template_type: 'string',
                  webhook_url: 'string | null',
                }),
              ),
            },
          },
          description: 'template found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Template not found.', status: 'error' } } },
              schema: resolver(ErrorSchema),
            },
          },
          description: 'template not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Check the status of an uploaded template',
      tags: ['PDF'],
    }),
    validator('param', type({ template_id: 'string' })),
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
              schema: resolver(type({ 'errors?': 'string[]', status: "'success' | 'error'" })),
            },
          },
          description: 'update template success',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Update a Template',
      tags: ['PDF'],
    }),
    validator('param', type({ template_id: 'string' })),
    validator(
      'json',
      type({
        template: type({
          'allow_additional_properties?': 'boolean',
          'description?': 'string | null',
          'editable_submissions?': 'boolean',
          'expiration_interval?': "'minutes' | 'hours' | 'days'",
          'expire_after?': 'number',
          'expire_submissions?': 'boolean',
          'footer_html?': 'string | null',
          'header_html?': 'string | null',
          'html?': 'string | null',
          'name?': 'string | null',
          'public_submissions?': 'boolean',
          'public_web_form?': 'boolean',
          'redirect_url?': 'string | null',
          'scss?': 'string | null',
          'slack_webhook_url?': 'string | null',
          'webhook_url?': 'string | null',
        }),
      }),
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
                type({
                  'errors?': 'string[]',
                  'new_field_ids?': 'number.integer[]',
                  status: "'success' | 'error'",
                }),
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
                type({
                  'errors?': 'string[]',
                  'new_field_ids?': 'number.integer[]',
                  status: "'success' | 'error'",
                }),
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
    validator('param', type({ template_id: 'string' })),
    validator(
      'json',
      type({
        fields: type(
          type({
            'alignment?': "'left' | 'center' | 'right'",
            'autoCalculateMaxLength?': 'boolean',
            'backgroundColor?': 'string',
            'backgroundColorFieldName?': 'string',
            'backgroundColorFieldRequired?': 'boolean',
            'barcodeSymbology?': 'string',
            'bold?': 'boolean',
            'characterSpacing?': 'number',
            'checkCharacter?': "'&#10003;' | '&#10004;' | '&#10006;' | '&#10007;' | '&#10008;'",
            'checkColor?': 'string',
            'checkColorFieldName?': 'string',
            'checkColorFieldRequired?': 'boolean',
            'color?': 'string',
            'colorFieldName?': 'string',
            'colorFieldRequired?': 'boolean',
            'comb?': 'boolean',
            'combNumberOfCells?': 'number >= 0',
            'combValueOffset?': 'number',
            'combinedFieldFormat?': 'string',
            'combinedFieldNames?': 'string',
            'combinedFieldSeparator?': 'string',
            'combinedFieldType?': 'string',
            'condition?': 'string',
            'currency?': 'boolean',
            'dateTimeFormat?': 'string',
            'decimalPlaces?': 'number >= 0',
            'default?': 'string',
            'description?': 'string',
            'displayType?': "'text' | 'check' | 'qrcode' | 'barcode' | 'image' | 'shape'",
            'exclusiveMaximum?': 'boolean',
            'exclusiveMinimum?': 'boolean',
            'falseText?': 'string',
            'fontSize?': 'number >= 0',
            'height?': 'number >= 0',
            'hidden?': 'boolean',
            'id?': 'number >= 0',
            'imageGravity?':
              "'NorthWest' | 'North' | 'NorthEast' | 'West' | 'Center' | 'East' | 'SouthWest' | 'South' | 'SouthEast'",
            'imageScaleType?': "'fit' | 'fill' | 'stretch'",
            'includeTime?': 'boolean',
            'integer?': 'boolean',
            'invertBooleanCondition?': 'boolean',
            'maxLength?': 'number',
            'maximum?': 'number',
            'metadata?': 'string',
            'minLength?': 'number',
            'minimum?': 'number',
            'multiline?': 'boolean',
            'multilineLines?': 'number >= 0',
            name: 'string',
            'numberConditionRangeExclusiveMax?': 'boolean',
            'numberConditionRangeExclusiveMin?': 'boolean',
            'numberConditionRangeMax?': 'number',
            'numberConditionRangeMin?': 'number',
            'numberConditionType?': "'equals' | 'range' | 'gte' | 'gt' | 'lte' | 'lt'",
            'opacity?': 'number >= 0 & number <= 1',
            'optionList?': 'string',
            'overflow?': "'shrink_to_fit' | 'truncate'",
            page: 'number >= 1',
            'placeholder?': 'string',
            'qrcodeColor?': 'string',
            'qrcodeColorFieldName?': 'string',
            'qrcodeColorFieldRequired?': 'boolean',
            'required?': 'boolean',
            'rotation?': 'number >= 0 & number <= 360',
            'shapeBorderColor?': 'string',
            'shapeBorderColorFieldName?': 'string',
            'shapeBorderColorFieldRequired?': 'boolean',
            'shapeBorderWidth?': 'number >= 0',
            'shapeFillColor?': 'string',
            'shapeFillColorFieldName?': 'string',
            'shapeFillColorFieldRequired?': 'boolean',
            'shapeType?': "'square' | 'rectangle' | 'circle' | 'ellipse'",
            'signatureAllowDraw?': 'boolean',
            'signatureAllowType?': 'boolean',
            'static?': 'boolean',
            'strikethrough?': 'boolean',
            'stringConditionType?': "'equals' | 'contains' | 'starts_with' | 'ends_with' | 'regex'",
            'title?': 'string',
            'trueText?': 'string',
            'type?':
              "'string' | 'number' | 'boolean' | 'date' | 'address' | 'country' | 'email' | 'url' | 'image' | 'signature' | 'barcode' | 'combined'",
            'typeface?': 'string',
            'uppercase?': 'boolean',
            'vAlignment?': "'bottom' | 'center' | 'top'",
            'width?': 'number >= 0',
            'x?': 'number >= 0',
            'y?': 'number >= 0',
            '+': 'reject',
          }),
        ).array(),
      }),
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
                type({
                  allow_additional_properties: 'boolean',
                  description: 'string | null',
                  document_url: 'string | null',
                  editable_submissions: 'boolean',
                  expiration_interval: "'minutes' | 'hours' | 'days'",
                  expire_after: 'number',
                  expire_submissions: 'boolean',
                  id: 'string',
                  locked: 'boolean',
                  name: 'string | null',
                  page_dimensions: type(
                    type(type('number[]').and(type('unknown[] == 2'))).array(),
                  ).or('null'),
                  parent_folder_id: 'string | null',
                  path: 'string',
                  permanent_document_url: 'string | null',
                  public_submissions: 'boolean',
                  public_web_form: 'boolean',
                  redirect_url: 'string | null',
                  slack_webhook_url: 'string | null',
                  template_type: 'string',
                  webhook_url: 'string | null',
                }),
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
              schema: resolver(ErrorSchema),
            },
          },
          description: 'folder not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Copy a Template',
      tags: ['PDF'],
    }),
    validator('param', type({ template_id: 'string' })),
    validator('json', type({ 'name?': 'string', parent_folder_id: 'string' })),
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
                type({
                  allow_additional_properties: 'boolean',
                  description: 'string | null',
                  document_url: 'string | null',
                  editable_submissions: 'boolean',
                  expiration_interval: "'minutes' | 'hours' | 'days'",
                  expire_after: 'number',
                  expire_submissions: 'boolean',
                  id: 'string',
                  locked: 'boolean',
                  name: 'string | null',
                  page_dimensions: type(
                    type(type('number[]').and(type('unknown[] == 2'))).array(),
                  ).or('null'),
                  parent_folder_id: 'string | null',
                  path: 'string',
                  permanent_document_url: 'string | null',
                  public_submissions: 'boolean',
                  public_web_form: 'boolean',
                  redirect_url: 'string | null',
                  slack_webhook_url: 'string | null',
                  template_type: 'string',
                  webhook_url: 'string | null',
                }),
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
              schema: resolver(ErrorSchema),
            },
          },
          description: 'folder not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Move Template to folder',
      tags: ['PDF'],
    }),
    validator('param', type({ template_id: 'string' })),
    validator('json', type({ parent_folder_id: 'string' })),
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
                type({
                  '$schema?': 'string.url',
                  'additionalProperties?': 'boolean',
                  'definitions?': type({}),
                  'description?': 'string',
                  'id?': 'string',
                  'properties?': type({}),
                  'required?': 'unknown[]',
                  'title?': 'string',
                  'type?': 'string',
                  '+': 'reject',
                }),
              ),
            },
          },
          description: 'template found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Template not found.', status: 'error' } } },
              schema: resolver(ErrorSchema),
            },
          },
          description: 'template not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Fetch the JSON schema for a template',
      tags: ['PDF'],
    }),
    validator('param', type({ template_id: 'string' })),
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
                type({
                  limit: 'number',
                  next_cursor: 'string | null',
                  submissions: type(SubmissionSchema).array(),
                }),
              ),
            },
          },
          description: 'listing submissions',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'invalid template id',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'List all submissions for a given template',
      tags: ['PDF'],
    }),
    validator('param', type({ template_id: 'string' })),
    validator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'created_after?': 'string',
        'created_before?': 'string',
        'type?': 'string',
        'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
                type({
                  'errors?': 'string[]',
                  status: "'success' | 'error'",
                  submission: SubmissionSchema,
                }),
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
              schema: resolver(ErrorSchema),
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
              schema: resolver(AuthenticationErrorSchema),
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
              schema: resolver(InvalidRequestSchema),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Generates a new PDF',
      tags: ['PDF'],
    }),
    validator('param', type({ template_id: 'string' })),
    validator(
      'json',
      type({
        'css?': 'string',
        data: type({}),
        'data_requests?': type(
          type({
            'auth_phone_number_hash?': 'string | null',
            'auth_provider?': 'string | null',
            'auth_second_factor_type?':
              "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
            'auth_session_id_hash?': 'string | null',
            'auth_session_started_at?': 'string | null',
            auth_type:
              "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
            'auth_user_id_hash?': 'string | null',
            'auth_username_hash?': 'string | null',
            email: 'string | null',
            'fields?': 'string[] | null',
            'metadata?': type({}),
            'name?': 'string | null',
            'order?': 'number.integer',
          }),
        ).array(),
        'expires_in?': 'number.integer',
        'field_overrides?': type({}),
        'html?': 'string',
        'metadata?': type({}),
        'password?': 'string',
        'test?': 'boolean',
      }),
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
                type(
                  type({
                    'errors?': 'string[]',
                    status: "'success' | 'error'",
                    submission: SubmissionSchema,
                  }),
                ).array(),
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
              schema: resolver(ErrorSchema),
            },
          },
          description: 'invalid JSON',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(AuthenticationErrorSchema),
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
              schema: resolver(type(InvalidRequestSchema).array()),
            },
          },
          description: 'invalid requests',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Generates multiple PDFs',
      tags: ['PDF'],
    }),
    validator('param', type({ template_id: 'string' })),
    validator(
      'json',
      type({
        'css?': 'string',
        data: type({}),
        'data_requests?': type(
          type({
            'auth_phone_number_hash?': 'string | null',
            'auth_provider?': 'string | null',
            'auth_second_factor_type?':
              "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
            'auth_session_id_hash?': 'string | null',
            'auth_session_started_at?': 'string | null',
            auth_type:
              "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
            'auth_user_id_hash?': 'string | null',
            'auth_username_hash?': 'string | null',
            email: 'string | null',
            'fields?': 'string[] | null',
            'metadata?': type({}),
            'name?': 'string | null',
            'order?': 'number.integer',
          }),
        ).array(),
        'html?': 'string',
        'metadata?': type({}),
        'test?': 'boolean',
      }),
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
                type({
                  allow_additional_properties: 'boolean',
                  defaults: type({
                    color: 'string | null',
                    fontSize: 'number',
                    typeface: 'string',
                  }),
                  demo: 'boolean',
                  description: 'string | null',
                  document_filename: 'string | null',
                  document_md5: 'string | null',
                  document_parse_error: 'boolean',
                  document_processed: 'boolean',
                  document_state: 'string',
                  document_url: 'string | null',
                  editable_submissions: 'boolean',
                  embed_domains: 'string[] | null',
                  encrypt_pdfs: 'boolean',
                  encrypt_pdfs_password: 'string | null',
                  expiration_interval: "'minutes' | 'hours' | 'days'",
                  expire_after: 'number',
                  expire_submissions: 'boolean',
                  field_order: 'number[][]',
                  fields: type({}),
                  first_template: 'boolean',
                  footer_html: 'string | null',
                  header_html: 'string | null',
                  html: 'string | null',
                  id: 'string',
                  locked: 'boolean',
                  name: 'string | null',
                  page_count: 'number',
                  page_dimensions: type(
                    type(type('number[]').and(type('unknown[] == 2'))).array(),
                  ).or('null'),
                  parent_folder_id: 'string | null',
                  path: 'string',
                  permanent_document_url: 'string | null',
                  public_submissions: 'boolean',
                  public_web_form: 'boolean',
                  redirect_url: 'string | null',
                  scss: 'string | null',
                  shared_field_data: type({}),
                  slack_webhook_url: 'string | null',
                  template_type: 'string',
                  webhook_url: 'string | null',
                }),
              ),
            },
          },
          description: 'template found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Template not found.', status: 'error' } } },
              schema: resolver(ErrorSchema),
            },
          },
          description: 'template not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Fetch the full template attributes',
      tags: ['PDF'],
    }),
    validator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

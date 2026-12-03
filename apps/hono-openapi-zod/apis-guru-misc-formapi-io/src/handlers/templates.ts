import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.array(
                  z.object({
                    allow_additional_properties: z.boolean(),
                    description: z.string().nullable(),
                    document_url: z.string().nullable(),
                    editable_submissions: z.boolean(),
                    expiration_interval: z.enum(['minutes', 'hours', 'days']),
                    expire_after: z.number(),
                    expire_submissions: z.boolean(),
                    id: z.string(),
                    locked: z.boolean(),
                    name: z.string().nullable(),
                    page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
                    parent_folder_id: z.string().nullable(),
                    path: z.string(),
                    permanent_document_url: z.string().nullable(),
                    public_submissions: z.boolean(),
                    public_web_form: z.boolean(),
                    redirect_url: z.string().nullable(),
                    slack_webhook_url: z.string().nullable(),
                    template_type: z.string(),
                    webhook_url: z.string().nullable(),
                  }),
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
      z.object({
        query: z.string().exactOptional(),
        parent_folder_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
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
                z
                  .looseObject({
                    allow_additional_properties: z.boolean(),
                    description: z.string().nullable(),
                    editable_submissions: z.boolean(),
                    expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
                    expire_after: z.number().exactOptional(),
                    expire_submissions: z.boolean(),
                    id: z.string(),
                    locked: z.boolean(),
                    name: z.string().nullable(),
                    parent_folder_id: z.string().nullable().exactOptional(),
                    path: z.string().exactOptional(),
                    public_submissions: z.boolean(),
                    public_web_form: z.boolean(),
                    redirect_url: z.string().nullable(),
                    slack_webhook_url: z.string().nullable(),
                    template_type: z.string(),
                    webhook_url: z.string().nullable(),
                  })
                  .refine((val) => ['page_dimensions'].every((key) => key in val)),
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
      z.object({
        'template[document]': z.file().meta({ examples: ['<Uploaded File>'] }),
        'template[name]': z.string().meta({ examples: ['Test Template'] }),
        'template[parent_folder_id]': z
          .string()
          .meta({ examples: ['fld_000000000000000001'] })
          .exactOptional(),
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
                z.object({
                  allow_additional_properties: z.boolean(),
                  description: z.string().nullable(),
                  document_url: z.string().nullable(),
                  editable_submissions: z.boolean(),
                  expiration_interval: z.enum(['minutes', 'hours', 'days']),
                  expire_after: z.number(),
                  expire_submissions: z.boolean(),
                  id: z.string(),
                  locked: z.boolean(),
                  name: z.string().nullable(),
                  page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
                  parent_folder_id: z.string().nullable(),
                  path: z.string(),
                  permanent_document_url: z.string().nullable(),
                  public_submissions: z.boolean(),
                  public_web_form: z.boolean(),
                  redirect_url: z.string().nullable(),
                  slack_webhook_url: z.string().nullable(),
                  template_type: z.string(),
                  webhook_url: z.string().nullable(),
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
    validator('param', z.object({ template_id: z.string() })),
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
                z.object({
                  errors: z.array(z.string()).exactOptional(),
                  status: z.enum(['success', 'error']),
                }),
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
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'json',
      z
        .object({
          template: z.object({
            allow_additional_properties: z.boolean().exactOptional(),
            description: z.string().nullable().exactOptional(),
            editable_submissions: z.boolean().exactOptional(),
            expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
            expire_after: z.number().exactOptional(),
            expire_submissions: z.boolean().exactOptional(),
            footer_html: z.string().nullable().exactOptional(),
            header_html: z.string().nullable().exactOptional(),
            html: z.string().nullable().exactOptional(),
            name: z.string().nullable().exactOptional(),
            public_submissions: z.boolean().exactOptional(),
            public_web_form: z.boolean().exactOptional(),
            redirect_url: z.string().nullable().exactOptional(),
            scss: z.string().nullable().exactOptional(),
            slack_webhook_url: z.string().nullable().exactOptional(),
            webhook_url: z.string().nullable().exactOptional(),
          }),
        })
        .meta({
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
                z.object({
                  errors: z.array(z.string()).exactOptional(),
                  new_field_ids: z.array(z.int()).exactOptional(),
                  status: z.enum(['success', 'error']),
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
                z.object({
                  errors: z.array(z.string()).exactOptional(),
                  new_field_ids: z.array(z.int()).exactOptional(),
                  status: z.enum(['success', 'error']),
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
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'json',
      z
        .object({
          fields: z.array(
            z.strictObject({
              alignment: z.enum(['left', 'center', 'right']).exactOptional(),
              autoCalculateMaxLength: z.boolean().exactOptional(),
              backgroundColor: z.string().exactOptional(),
              backgroundColorFieldName: z.string().exactOptional(),
              backgroundColorFieldRequired: z.boolean().exactOptional(),
              barcodeSymbology: z.string().exactOptional(),
              bold: z.boolean().exactOptional(),
              characterSpacing: z.number().exactOptional(),
              checkCharacter: z
                .enum(['&#10003;', '&#10004;', '&#10006;', '&#10007;', '&#10008;'])
                .exactOptional(),
              checkColor: z.string().exactOptional(),
              checkColorFieldName: z.string().exactOptional(),
              checkColorFieldRequired: z.boolean().exactOptional(),
              color: z.string().exactOptional(),
              colorFieldName: z.string().exactOptional(),
              colorFieldRequired: z.boolean().exactOptional(),
              comb: z.boolean().exactOptional(),
              combNumberOfCells: z.number().min(0).exactOptional(),
              combValueOffset: z.number().exactOptional(),
              combinedFieldFormat: z.string().exactOptional(),
              combinedFieldNames: z.string().exactOptional(),
              combinedFieldSeparator: z.string().exactOptional(),
              combinedFieldType: z.string().exactOptional(),
              condition: z.string().exactOptional(),
              currency: z.boolean().exactOptional(),
              dateTimeFormat: z.string().exactOptional(),
              decimalPlaces: z.number().min(0).exactOptional(),
              default: z.string().exactOptional(),
              description: z.string().exactOptional(),
              displayType: z
                .enum(['text', 'check', 'qrcode', 'barcode', 'image', 'shape'])
                .exactOptional(),
              exclusiveMaximum: z.boolean().exactOptional(),
              exclusiveMinimum: z.boolean().exactOptional(),
              falseText: z.string().exactOptional(),
              fontSize: z.number().min(0).exactOptional(),
              height: z.number().min(0).exactOptional(),
              hidden: z.boolean().exactOptional(),
              id: z.number().min(0).exactOptional(),
              imageGravity: z
                .enum([
                  'NorthWest',
                  'North',
                  'NorthEast',
                  'West',
                  'Center',
                  'East',
                  'SouthWest',
                  'South',
                  'SouthEast',
                ])
                .exactOptional(),
              imageScaleType: z.enum(['fit', 'fill', 'stretch']).exactOptional(),
              includeTime: z.boolean().exactOptional(),
              integer: z.boolean().exactOptional(),
              invertBooleanCondition: z.boolean().exactOptional(),
              maxLength: z.number().exactOptional(),
              maximum: z.number().exactOptional(),
              metadata: z.string().exactOptional(),
              minLength: z.number().exactOptional(),
              minimum: z.number().exactOptional(),
              multiline: z.boolean().exactOptional(),
              multilineLines: z.number().min(0).exactOptional(),
              name: z.string(),
              numberConditionRangeExclusiveMax: z.boolean().exactOptional(),
              numberConditionRangeExclusiveMin: z.boolean().exactOptional(),
              numberConditionRangeMax: z.number().exactOptional(),
              numberConditionRangeMin: z.number().exactOptional(),
              numberConditionType: z
                .enum(['equals', 'range', 'gte', 'gt', 'lte', 'lt'])
                .exactOptional(),
              opacity: z.number().min(0).max(1).exactOptional(),
              optionList: z.string().exactOptional(),
              overflow: z.enum(['shrink_to_fit', 'truncate']).exactOptional(),
              page: z.number().min(1),
              placeholder: z.string().exactOptional(),
              qrcodeColor: z.string().exactOptional(),
              qrcodeColorFieldName: z.string().exactOptional(),
              qrcodeColorFieldRequired: z.boolean().exactOptional(),
              required: z.boolean().exactOptional(),
              rotation: z.number().min(0).max(360).exactOptional(),
              shapeBorderColor: z.string().exactOptional(),
              shapeBorderColorFieldName: z.string().exactOptional(),
              shapeBorderColorFieldRequired: z.boolean().exactOptional(),
              shapeBorderWidth: z.number().min(0).exactOptional(),
              shapeFillColor: z.string().exactOptional(),
              shapeFillColorFieldName: z.string().exactOptional(),
              shapeFillColorFieldRequired: z.boolean().exactOptional(),
              shapeType: z.enum(['square', 'rectangle', 'circle', 'ellipse']).exactOptional(),
              signatureAllowDraw: z.boolean().exactOptional(),
              signatureAllowType: z.boolean().exactOptional(),
              static: z.boolean().exactOptional(),
              strikethrough: z.boolean().exactOptional(),
              stringConditionType: z
                .enum(['equals', 'contains', 'starts_with', 'ends_with', 'regex'])
                .exactOptional(),
              title: z.string().exactOptional(),
              trueText: z.string().exactOptional(),
              type: z
                .enum([
                  'string',
                  'number',
                  'boolean',
                  'date',
                  'address',
                  'country',
                  'email',
                  'url',
                  'image',
                  'signature',
                  'barcode',
                  'combined',
                ])
                .exactOptional(),
              typeface: z.string().exactOptional(),
              uppercase: z.boolean().exactOptional(),
              vAlignment: z.enum(['bottom', 'center', 'top']).exactOptional(),
              width: z.number().min(0).exactOptional(),
              x: z.number().min(0).exactOptional(),
              y: z.number().min(0).exactOptional(),
            }),
          ),
        })
        .meta({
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
                z.object({
                  allow_additional_properties: z.boolean(),
                  description: z.string().nullable(),
                  document_url: z.string().nullable(),
                  editable_submissions: z.boolean(),
                  expiration_interval: z.enum(['minutes', 'hours', 'days']),
                  expire_after: z.number(),
                  expire_submissions: z.boolean(),
                  id: z.string(),
                  locked: z.boolean(),
                  name: z.string().nullable(),
                  page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
                  parent_folder_id: z.string().nullable(),
                  path: z.string(),
                  permanent_document_url: z.string().nullable(),
                  public_submissions: z.boolean(),
                  public_web_form: z.boolean(),
                  redirect_url: z.string().nullable(),
                  slack_webhook_url: z.string().nullable(),
                  template_type: z.string(),
                  webhook_url: z.string().nullable(),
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
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'json',
      z
        .object({ name: z.string().exactOptional(), parent_folder_id: z.string() })
        .meta({
          examples: [{ name: 'Copied Template Name', parent_folder_id: 'fld_000000000000000001' }],
        }),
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
                z.object({
                  allow_additional_properties: z.boolean(),
                  description: z.string().nullable(),
                  document_url: z.string().nullable(),
                  editable_submissions: z.boolean(),
                  expiration_interval: z.enum(['minutes', 'hours', 'days']),
                  expire_after: z.number(),
                  expire_submissions: z.boolean(),
                  id: z.string(),
                  locked: z.boolean(),
                  name: z.string().nullable(),
                  page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
                  parent_folder_id: z.string().nullable(),
                  path: z.string(),
                  permanent_document_url: z.string().nullable(),
                  public_submissions: z.boolean(),
                  public_web_form: z.boolean(),
                  redirect_url: z.string().nullable(),
                  slack_webhook_url: z.string().nullable(),
                  template_type: z.string(),
                  webhook_url: z.string().nullable(),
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
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'json',
      z
        .object({ parent_folder_id: z.string() })
        .meta({ examples: [{ parent_folder_id: 'fld_000000000000000001' }] }),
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
                z.strictObject({
                  $schema: z.url().exactOptional(),
                  additionalProperties: z.boolean().exactOptional(),
                  definitions: z.object({}).default({}).exactOptional(),
                  description: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  properties: z.object({}).exactOptional(),
                  required: z.array(z.any()).exactOptional(),
                  title: z.string().exactOptional(),
                  type: z.string().exactOptional(),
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
    validator('param', z.object({ template_id: z.string() })),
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
                z.object({
                  limit: z.number(),
                  next_cursor: z.string().nullable(),
                  submissions: z.array(SubmissionSchema),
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
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        created_after: z.string().exactOptional(),
        created_before: z.string().exactOptional(),
        type: z.string().exactOptional(),
        include_data: z.stringbool().exactOptional(),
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
                z.object({
                  errors: z.array(z.string()).exactOptional(),
                  status: z.enum(['success', 'error']),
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
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'json',
      z
        .object({
          css: z.string().exactOptional(),
          data: z.object({}),
          data_requests: z
            .array(
              z.object({
                auth_phone_number_hash: z.string().nullable().exactOptional(),
                auth_provider: z.string().nullable().exactOptional(),
                auth_second_factor_type: z
                  .enum([
                    'none',
                    'phone_number',
                    'totp',
                    'mobile_push',
                    'security_key',
                    'fingerprint',
                  ])
                  .exactOptional(),
                auth_session_id_hash: z.string().nullable().exactOptional(),
                auth_session_started_at: z.string().nullable().exactOptional(),
                auth_type: z.enum([
                  'none',
                  'password',
                  'oauth',
                  'email_link',
                  'phone_number',
                  'ldap',
                  'saml',
                ]),
                auth_user_id_hash: z.string().nullable().exactOptional(),
                auth_username_hash: z.string().nullable().exactOptional(),
                email: z.string().nullable(),
                fields: z.array(z.string()).nullable().exactOptional(),
                metadata: z.object({}).exactOptional(),
                name: z.string().nullable().exactOptional(),
                order: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
          expires_in: z.int().exactOptional(),
          field_overrides: z.object({}).exactOptional(),
          html: z.string().exactOptional(),
          metadata: z.object({}).exactOptional(),
          password: z.string().exactOptional(),
          test: z.boolean().exactOptional(),
        })
        .meta({
          examples: [
            {
              data: { first_name: 'John', last_name: 'Smith', phone_number: '+11234567890' },
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
            },
          ],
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
                z.array(
                  z.object({
                    errors: z.array(z.string()).exactOptional(),
                    status: z.enum(['success', 'error']),
                    submission: SubmissionSchema,
                  }),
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
              schema: resolver(z.array(InvalidRequestSchema)),
            },
          },
          description: 'invalid requests',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Generates multiple PDFs',
      tags: ['PDF'],
    }),
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'json',
      z
        .object({
          css: z.string().exactOptional(),
          data: z.object({}),
          data_requests: z
            .array(
              z.object({
                auth_phone_number_hash: z.string().nullable().exactOptional(),
                auth_provider: z.string().nullable().exactOptional(),
                auth_second_factor_type: z
                  .enum([
                    'none',
                    'phone_number',
                    'totp',
                    'mobile_push',
                    'security_key',
                    'fingerprint',
                  ])
                  .exactOptional(),
                auth_session_id_hash: z.string().nullable().exactOptional(),
                auth_session_started_at: z.string().nullable().exactOptional(),
                auth_type: z.enum([
                  'none',
                  'password',
                  'oauth',
                  'email_link',
                  'phone_number',
                  'ldap',
                  'saml',
                ]),
                auth_user_id_hash: z.string().nullable().exactOptional(),
                auth_username_hash: z.string().nullable().exactOptional(),
                email: z.string().nullable(),
                fields: z.array(z.string()).nullable().exactOptional(),
                metadata: z.object({}).exactOptional(),
                name: z.string().nullable().exactOptional(),
                order: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
          html: z.string().exactOptional(),
          metadata: z.object({}).exactOptional(),
          test: z.boolean().exactOptional(),
        })
        .meta({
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
                z.object({
                  allow_additional_properties: z.boolean(),
                  defaults: z.object({
                    color: z.string().nullable(),
                    fontSize: z.number(),
                    typeface: z.string(),
                  }),
                  demo: z.boolean(),
                  description: z.string().nullable(),
                  document_filename: z.string().nullable(),
                  document_md5: z.string().nullable(),
                  document_parse_error: z.boolean(),
                  document_processed: z.boolean(),
                  document_state: z.string(),
                  document_url: z.string().nullable(),
                  editable_submissions: z.boolean(),
                  embed_domains: z.array(z.string()).nullable(),
                  encrypt_pdfs: z.boolean(),
                  encrypt_pdfs_password: z.string().nullable(),
                  expiration_interval: z.enum(['minutes', 'hours', 'days']),
                  expire_after: z.number(),
                  expire_submissions: z.boolean(),
                  field_order: z.array(z.array(z.number())),
                  fields: z.object({}),
                  first_template: z.boolean(),
                  footer_html: z.string().nullable(),
                  header_html: z.string().nullable(),
                  html: z.string().nullable(),
                  id: z.string(),
                  locked: z.boolean(),
                  name: z.string().nullable(),
                  page_count: z.number(),
                  page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
                  parent_folder_id: z.string().nullable(),
                  path: z.string(),
                  permanent_document_url: z.string().nullable(),
                  public_submissions: z.boolean(),
                  public_web_form: z.boolean(),
                  redirect_url: z.string().nullable(),
                  scss: z.string().nullable(),
                  shared_field_data: z.object({}),
                  slack_webhook_url: z.string().nullable(),
                  template_type: z.string(),
                  webhook_url: z.string().nullable(),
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
    validator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

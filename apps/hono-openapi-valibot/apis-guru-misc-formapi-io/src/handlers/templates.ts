import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.array(
                  v.object({
                    allow_additional_properties: v.boolean(),
                    description: v.nullable(v.string()),
                    document_url: v.nullable(v.string()),
                    editable_submissions: v.boolean(),
                    expiration_interval: v.picklist(['minutes', 'hours', 'days']),
                    expire_after: v.number(),
                    expire_submissions: v.boolean(),
                    id: v.string(),
                    locked: v.boolean(),
                    name: v.nullable(v.string()),
                    page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
                    parent_folder_id: v.nullable(v.string()),
                    path: v.string(),
                    permanent_document_url: v.nullable(v.string()),
                    public_submissions: v.boolean(),
                    public_web_form: v.boolean(),
                    redirect_url: v.nullable(v.string()),
                    slack_webhook_url: v.nullable(v.string()),
                    template_type: v.string(),
                    webhook_url: v.nullable(v.string()),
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
      v.partial(
        v.object({
          query: v.string(),
          parent_folder_id: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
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
                v.pipe(
                  v.looseObject({
                    allow_additional_properties: v.boolean(),
                    description: v.nullable(v.string()),
                    editable_submissions: v.boolean(),
                    expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
                    expire_after: v.optional(v.number()),
                    expire_submissions: v.boolean(),
                    id: v.string(),
                    locked: v.boolean(),
                    name: v.nullable(v.string()),
                    parent_folder_id: v.optional(v.nullable(v.string())),
                    path: v.optional(v.string()),
                    public_submissions: v.boolean(),
                    public_web_form: v.boolean(),
                    redirect_url: v.nullable(v.string()),
                    slack_webhook_url: v.nullable(v.string()),
                    template_type: v.string(),
                    webhook_url: v.nullable(v.string()),
                  }),
                  v.check((input) => ['page_dimensions'].every((key) => key in input)),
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
      v.object({
        'template[document]': v.pipe(v.file(), v.metadata({ examples: ['<Uploaded File>'] })),
        'template[name]': v.pipe(v.string(), v.metadata({ examples: ['Test Template'] })),
        'template[parent_folder_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['fld_000000000000000001'] })),
        ),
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
                v.object({
                  allow_additional_properties: v.boolean(),
                  description: v.nullable(v.string()),
                  document_url: v.nullable(v.string()),
                  editable_submissions: v.boolean(),
                  expiration_interval: v.picklist(['minutes', 'hours', 'days']),
                  expire_after: v.number(),
                  expire_submissions: v.boolean(),
                  id: v.string(),
                  locked: v.boolean(),
                  name: v.nullable(v.string()),
                  page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
                  parent_folder_id: v.nullable(v.string()),
                  path: v.string(),
                  permanent_document_url: v.nullable(v.string()),
                  public_submissions: v.boolean(),
                  public_web_form: v.boolean(),
                  redirect_url: v.nullable(v.string()),
                  slack_webhook_url: v.nullable(v.string()),
                  template_type: v.string(),
                  webhook_url: v.nullable(v.string()),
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
    validator('param', v.object({ template_id: v.string() })),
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
                v.object({
                  errors: v.optional(v.array(v.string())),
                  status: v.picklist(['success', 'error']),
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
    validator('param', v.object({ template_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          template: v.partial(
            v.object({
              allow_additional_properties: v.boolean(),
              description: v.nullable(v.string()),
              editable_submissions: v.boolean(),
              expiration_interval: v.picklist(['minutes', 'hours', 'days']),
              expire_after: v.number(),
              expire_submissions: v.boolean(),
              footer_html: v.nullable(v.string()),
              header_html: v.nullable(v.string()),
              html: v.nullable(v.string()),
              name: v.nullable(v.string()),
              public_submissions: v.boolean(),
              public_web_form: v.boolean(),
              redirect_url: v.nullable(v.string()),
              scss: v.nullable(v.string()),
              slack_webhook_url: v.nullable(v.string()),
              webhook_url: v.nullable(v.string()),
            }),
          ),
        }),
        v.metadata({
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
                v.object({
                  errors: v.optional(v.array(v.string())),
                  new_field_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
                  status: v.picklist(['success', 'error']),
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
                v.object({
                  errors: v.optional(v.array(v.string())),
                  new_field_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
                  status: v.picklist(['success', 'error']),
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
    validator('param', v.object({ template_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          fields: v.array(
            v.strictObject({
              alignment: v.optional(v.picklist(['left', 'center', 'right'])),
              autoCalculateMaxLength: v.optional(v.boolean()),
              backgroundColor: v.optional(v.string()),
              backgroundColorFieldName: v.optional(v.string()),
              backgroundColorFieldRequired: v.optional(v.boolean()),
              barcodeSymbology: v.optional(v.string()),
              bold: v.optional(v.boolean()),
              characterSpacing: v.optional(v.number()),
              checkCharacter: v.optional(
                v.picklist(['&#10003;', '&#10004;', '&#10006;', '&#10007;', '&#10008;']),
              ),
              checkColor: v.optional(v.string()),
              checkColorFieldName: v.optional(v.string()),
              checkColorFieldRequired: v.optional(v.boolean()),
              color: v.optional(v.string()),
              colorFieldName: v.optional(v.string()),
              colorFieldRequired: v.optional(v.boolean()),
              comb: v.optional(v.boolean()),
              combNumberOfCells: v.optional(v.pipe(v.number(), v.minValue(0))),
              combValueOffset: v.optional(v.number()),
              combinedFieldFormat: v.optional(v.string()),
              combinedFieldNames: v.optional(v.string()),
              combinedFieldSeparator: v.optional(v.string()),
              combinedFieldType: v.optional(v.string()),
              condition: v.optional(v.string()),
              currency: v.optional(v.boolean()),
              dateTimeFormat: v.optional(v.string()),
              decimalPlaces: v.optional(v.pipe(v.number(), v.minValue(0))),
              default: v.optional(v.string()),
              description: v.optional(v.string()),
              displayType: v.optional(
                v.picklist(['text', 'check', 'qrcode', 'barcode', 'image', 'shape']),
              ),
              exclusiveMaximum: v.optional(v.boolean()),
              exclusiveMinimum: v.optional(v.boolean()),
              falseText: v.optional(v.string()),
              fontSize: v.optional(v.pipe(v.number(), v.minValue(0))),
              height: v.optional(v.pipe(v.number(), v.minValue(0))),
              hidden: v.optional(v.boolean()),
              id: v.optional(v.pipe(v.number(), v.minValue(0))),
              imageGravity: v.optional(
                v.picklist([
                  'NorthWest',
                  'North',
                  'NorthEast',
                  'West',
                  'Center',
                  'East',
                  'SouthWest',
                  'South',
                  'SouthEast',
                ]),
              ),
              imageScaleType: v.optional(v.picklist(['fit', 'fill', 'stretch'])),
              includeTime: v.optional(v.boolean()),
              integer: v.optional(v.boolean()),
              invertBooleanCondition: v.optional(v.boolean()),
              maxLength: v.optional(v.number()),
              maximum: v.optional(v.number()),
              metadata: v.optional(v.string()),
              minLength: v.optional(v.number()),
              minimum: v.optional(v.number()),
              multiline: v.optional(v.boolean()),
              multilineLines: v.optional(v.pipe(v.number(), v.minValue(0))),
              name: v.string(),
              numberConditionRangeExclusiveMax: v.optional(v.boolean()),
              numberConditionRangeExclusiveMin: v.optional(v.boolean()),
              numberConditionRangeMax: v.optional(v.number()),
              numberConditionRangeMin: v.optional(v.number()),
              numberConditionType: v.optional(
                v.picklist(['equals', 'range', 'gte', 'gt', 'lte', 'lt']),
              ),
              opacity: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              optionList: v.optional(v.string()),
              overflow: v.optional(v.picklist(['shrink_to_fit', 'truncate'])),
              page: v.pipe(v.number(), v.minValue(1)),
              placeholder: v.optional(v.string()),
              qrcodeColor: v.optional(v.string()),
              qrcodeColorFieldName: v.optional(v.string()),
              qrcodeColorFieldRequired: v.optional(v.boolean()),
              required: v.optional(v.boolean()),
              rotation: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(360))),
              shapeBorderColor: v.optional(v.string()),
              shapeBorderColorFieldName: v.optional(v.string()),
              shapeBorderColorFieldRequired: v.optional(v.boolean()),
              shapeBorderWidth: v.optional(v.pipe(v.number(), v.minValue(0))),
              shapeFillColor: v.optional(v.string()),
              shapeFillColorFieldName: v.optional(v.string()),
              shapeFillColorFieldRequired: v.optional(v.boolean()),
              shapeType: v.optional(v.picklist(['square', 'rectangle', 'circle', 'ellipse'])),
              signatureAllowDraw: v.optional(v.boolean()),
              signatureAllowType: v.optional(v.boolean()),
              static: v.optional(v.boolean()),
              strikethrough: v.optional(v.boolean()),
              stringConditionType: v.optional(
                v.picklist(['equals', 'contains', 'starts_with', 'ends_with', 'regex']),
              ),
              title: v.optional(v.string()),
              trueText: v.optional(v.string()),
              type: v.optional(
                v.picklist([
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
                ]),
              ),
              typeface: v.optional(v.string()),
              uppercase: v.optional(v.boolean()),
              vAlignment: v.optional(v.picklist(['bottom', 'center', 'top'])),
              width: v.optional(v.pipe(v.number(), v.minValue(0))),
              x: v.optional(v.pipe(v.number(), v.minValue(0))),
              y: v.optional(v.pipe(v.number(), v.minValue(0))),
            }),
          ),
        }),
        v.metadata({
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
                v.object({
                  allow_additional_properties: v.boolean(),
                  description: v.nullable(v.string()),
                  document_url: v.nullable(v.string()),
                  editable_submissions: v.boolean(),
                  expiration_interval: v.picklist(['minutes', 'hours', 'days']),
                  expire_after: v.number(),
                  expire_submissions: v.boolean(),
                  id: v.string(),
                  locked: v.boolean(),
                  name: v.nullable(v.string()),
                  page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
                  parent_folder_id: v.nullable(v.string()),
                  path: v.string(),
                  permanent_document_url: v.nullable(v.string()),
                  public_submissions: v.boolean(),
                  public_web_form: v.boolean(),
                  redirect_url: v.nullable(v.string()),
                  slack_webhook_url: v.nullable(v.string()),
                  template_type: v.string(),
                  webhook_url: v.nullable(v.string()),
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
    validator('param', v.object({ template_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({ name: v.optional(v.string()), parent_folder_id: v.string() }),
        v.metadata({
          examples: [{ name: 'Copied Template Name', parent_folder_id: 'fld_000000000000000001' }],
        }),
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
                v.object({
                  allow_additional_properties: v.boolean(),
                  description: v.nullable(v.string()),
                  document_url: v.nullable(v.string()),
                  editable_submissions: v.boolean(),
                  expiration_interval: v.picklist(['minutes', 'hours', 'days']),
                  expire_after: v.number(),
                  expire_submissions: v.boolean(),
                  id: v.string(),
                  locked: v.boolean(),
                  name: v.nullable(v.string()),
                  page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
                  parent_folder_id: v.nullable(v.string()),
                  path: v.string(),
                  permanent_document_url: v.nullable(v.string()),
                  public_submissions: v.boolean(),
                  public_web_form: v.boolean(),
                  redirect_url: v.nullable(v.string()),
                  slack_webhook_url: v.nullable(v.string()),
                  template_type: v.string(),
                  webhook_url: v.nullable(v.string()),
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
    validator('param', v.object({ template_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({ parent_folder_id: v.string() }),
        v.metadata({ examples: [{ parent_folder_id: 'fld_000000000000000001' }] }),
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
                v.strictObject({
                  $schema: v.optional(v.pipe(v.string(), v.url())),
                  additionalProperties: v.optional(v.boolean()),
                  definitions: v.optional(v.object({}), {}),
                  description: v.optional(v.string()),
                  id: v.optional(v.string()),
                  properties: v.optional(v.object({})),
                  required: v.optional(v.array(v.any())),
                  title: v.optional(v.string()),
                  type: v.optional(v.string()),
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
    validator('param', v.object({ template_id: v.string() })),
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
                v.object({
                  limit: v.number(),
                  next_cursor: v.nullable(v.string()),
                  submissions: v.array(SubmissionSchema),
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
    validator('param', v.object({ template_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          created_after: v.string(),
          created_before: v.string(),
          type: v.string(),
          include_data: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
                v.object({
                  errors: v.optional(v.array(v.string())),
                  status: v.picklist(['success', 'error']),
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
    validator('param', v.object({ template_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          css: v.optional(v.string()),
          data: v.object({}),
          data_requests: v.optional(
            v.array(
              v.object({
                auth_phone_number_hash: v.optional(v.nullable(v.string())),
                auth_provider: v.optional(v.nullable(v.string())),
                auth_second_factor_type: v.optional(
                  v.picklist([
                    'none',
                    'phone_number',
                    'totp',
                    'mobile_push',
                    'security_key',
                    'fingerprint',
                  ]),
                ),
                auth_session_id_hash: v.optional(v.nullable(v.string())),
                auth_session_started_at: v.optional(v.nullable(v.string())),
                auth_type: v.picklist([
                  'none',
                  'password',
                  'oauth',
                  'email_link',
                  'phone_number',
                  'ldap',
                  'saml',
                ]),
                auth_user_id_hash: v.optional(v.nullable(v.string())),
                auth_username_hash: v.optional(v.nullable(v.string())),
                email: v.nullable(v.string()),
                fields: v.optional(v.nullable(v.array(v.string()))),
                metadata: v.optional(v.object({})),
                name: v.optional(v.nullable(v.string())),
                order: v.optional(v.pipe(v.number(), v.integer())),
              }),
            ),
          ),
          expires_in: v.optional(v.pipe(v.number(), v.integer())),
          field_overrides: v.optional(v.object({})),
          html: v.optional(v.string()),
          metadata: v.optional(v.object({})),
          password: v.optional(v.string()),
          test: v.optional(v.boolean()),
        }),
        v.metadata({
          examples: [
            {
              data: { first_name: 'John', last_name: 'Smith', phone_number: '+11234567890' },
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
            },
          ],
        }),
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
                v.array(
                  v.object({
                    errors: v.optional(v.array(v.string())),
                    status: v.picklist(['success', 'error']),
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
              schema: resolver(v.array(InvalidRequestSchema)),
            },
          },
          description: 'invalid requests',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Generates multiple PDFs',
      tags: ['PDF'],
    }),
    validator('param', v.object({ template_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          css: v.optional(v.string()),
          data: v.object({}),
          data_requests: v.optional(
            v.array(
              v.object({
                auth_phone_number_hash: v.optional(v.nullable(v.string())),
                auth_provider: v.optional(v.nullable(v.string())),
                auth_second_factor_type: v.optional(
                  v.picklist([
                    'none',
                    'phone_number',
                    'totp',
                    'mobile_push',
                    'security_key',
                    'fingerprint',
                  ]),
                ),
                auth_session_id_hash: v.optional(v.nullable(v.string())),
                auth_session_started_at: v.optional(v.nullable(v.string())),
                auth_type: v.picklist([
                  'none',
                  'password',
                  'oauth',
                  'email_link',
                  'phone_number',
                  'ldap',
                  'saml',
                ]),
                auth_user_id_hash: v.optional(v.nullable(v.string())),
                auth_username_hash: v.optional(v.nullable(v.string())),
                email: v.nullable(v.string()),
                fields: v.optional(v.nullable(v.array(v.string()))),
                metadata: v.optional(v.object({})),
                name: v.optional(v.nullable(v.string())),
                order: v.optional(v.pipe(v.number(), v.integer())),
              }),
            ),
          ),
          html: v.optional(v.string()),
          metadata: v.optional(v.object({})),
          test: v.optional(v.boolean()),
        }),
        v.metadata({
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
                v.object({
                  allow_additional_properties: v.boolean(),
                  defaults: v.object({
                    color: v.nullable(v.string()),
                    fontSize: v.number(),
                    typeface: v.string(),
                  }),
                  demo: v.boolean(),
                  description: v.nullable(v.string()),
                  document_filename: v.nullable(v.string()),
                  document_md5: v.nullable(v.string()),
                  document_parse_error: v.boolean(),
                  document_processed: v.boolean(),
                  document_state: v.string(),
                  document_url: v.nullable(v.string()),
                  editable_submissions: v.boolean(),
                  embed_domains: v.nullable(v.array(v.string())),
                  encrypt_pdfs: v.boolean(),
                  encrypt_pdfs_password: v.nullable(v.string()),
                  expiration_interval: v.picklist(['minutes', 'hours', 'days']),
                  expire_after: v.number(),
                  expire_submissions: v.boolean(),
                  field_order: v.array(v.array(v.number())),
                  fields: v.object({}),
                  first_template: v.boolean(),
                  footer_html: v.nullable(v.string()),
                  header_html: v.nullable(v.string()),
                  html: v.nullable(v.string()),
                  id: v.string(),
                  locked: v.boolean(),
                  name: v.nullable(v.string()),
                  page_count: v.number(),
                  page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
                  parent_folder_id: v.nullable(v.string()),
                  path: v.string(),
                  permanent_document_url: v.nullable(v.string()),
                  public_submissions: v.boolean(),
                  public_web_form: v.boolean(),
                  redirect_url: v.nullable(v.string()),
                  scss: v.nullable(v.string()),
                  shared_field_data: v.object({}),
                  slack_webhook_url: v.nullable(v.string()),
                  template_type: v.string(),
                  webhook_url: v.nullable(v.string()),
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
    validator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

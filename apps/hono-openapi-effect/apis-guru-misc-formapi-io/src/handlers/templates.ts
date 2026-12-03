import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      allow_additional_properties: Schema.Boolean,
                      description: Schema.NullOr(Schema.String),
                      document_url: Schema.NullOr(Schema.String),
                      editable_submissions: Schema.Boolean,
                      expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
                      expire_after: Schema.Number,
                      expire_submissions: Schema.Boolean,
                      id: Schema.String,
                      locked: Schema.Boolean,
                      name: Schema.NullOr(Schema.String),
                      page_dimensions: Schema.NullOr(
                        Schema.Array(
                          Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2)),
                        ),
                      ),
                      parent_folder_id: Schema.NullOr(Schema.String),
                      path: Schema.String,
                      permanent_document_url: Schema.NullOr(Schema.String),
                      public_submissions: Schema.Boolean,
                      public_web_form: Schema.Boolean,
                      redirect_url: Schema.NullOr(Schema.String),
                      slack_webhook_url: Schema.NullOr(Schema.String),
                      template_type: Schema.String,
                      webhook_url: Schema.NullOr(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'filter templates by invalid folder id',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Get a list of all templates',
      tags: ['PDF'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          parent_folder_id: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(50),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      allow_additional_properties: Schema.Boolean,
                      description: Schema.NullOr(Schema.String),
                      editable_submissions: Schema.Boolean,
                      expiration_interval: Schema.optionalKey(
                        Schema.Literals(['minutes', 'hours', 'days']),
                      ),
                      expire_after: Schema.optionalKey(Schema.Number),
                      expire_submissions: Schema.Boolean,
                      id: Schema.String,
                      locked: Schema.Boolean,
                      name: Schema.NullOr(Schema.String),
                      parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      path: Schema.optionalKey(Schema.String),
                      public_submissions: Schema.Boolean,
                      public_web_form: Schema.Boolean,
                      redirect_url: Schema.NullOr(Schema.String),
                      slack_webhook_url: Schema.NullOr(Schema.String),
                      template_type: Schema.String,
                      webhook_url: Schema.NullOr(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) => ['page_dimensions'].every((key) => key in input)),
                  ),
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
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'template[document]': Schema.instanceOf(File).annotate({
            jsonSchemaExamples: ['<Uploaded File>'],
          }),
          'template[name]': Schema.String.annotate({ jsonSchemaExamples: ['Test Template'] }),
          'template[parent_folder_id]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fld_000000000000000001'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    allow_additional_properties: Schema.Boolean,
                    description: Schema.NullOr(Schema.String),
                    document_url: Schema.NullOr(Schema.String),
                    editable_submissions: Schema.Boolean,
                    expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
                    expire_after: Schema.Number,
                    expire_submissions: Schema.Boolean,
                    id: Schema.String,
                    locked: Schema.Boolean,
                    name: Schema.NullOr(Schema.String),
                    page_dimensions: Schema.NullOr(
                      Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
                    ),
                    parent_folder_id: Schema.NullOr(Schema.String),
                    path: Schema.String,
                    permanent_document_url: Schema.NullOr(Schema.String),
                    public_submissions: Schema.Boolean,
                    public_web_form: Schema.Boolean,
                    redirect_url: Schema.NullOr(Schema.String),
                    slack_webhook_url: Schema.NullOr(Schema.String),
                    template_type: Schema.String,
                    webhook_url: Schema.NullOr(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Template not found.', status: 'error' } } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'template not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Check the status of an uploaded template',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(Schema.Array(Schema.String)),
                    status: Schema.Literals(['success', 'error']),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template: Schema.Struct({
            allow_additional_properties: Schema.optionalKey(Schema.Boolean),
            description: Schema.optionalKey(Schema.NullOr(Schema.String)),
            editable_submissions: Schema.optionalKey(Schema.Boolean),
            expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
            expire_after: Schema.optionalKey(Schema.Number),
            expire_submissions: Schema.optionalKey(Schema.Boolean),
            footer_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
            header_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
            html: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            public_submissions: Schema.optionalKey(Schema.Boolean),
            public_web_form: Schema.optionalKey(Schema.Boolean),
            redirect_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            scss: Schema.optionalKey(Schema.NullOr(Schema.String)),
            slack_webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        }).annotate({
          jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(Schema.Array(Schema.String)),
                    new_field_ids: Schema.optionalKey(
                      Schema.Array(Schema.Number.check(Schema.isInt())),
                    ),
                    status: Schema.Literals(['success', 'error']),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(Schema.Array(Schema.String)),
                    new_field_ids: Schema.optionalKey(
                      Schema.Array(Schema.Number.check(Schema.isInt())),
                    ),
                    status: Schema.Literals(['success', 'error']),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                alignment: Schema.optionalKey(Schema.Literals(['left', 'center', 'right'])),
                autoCalculateMaxLength: Schema.optionalKey(Schema.Boolean),
                backgroundColor: Schema.optionalKey(Schema.String),
                backgroundColorFieldName: Schema.optionalKey(Schema.String),
                backgroundColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                barcodeSymbology: Schema.optionalKey(Schema.String),
                bold: Schema.optionalKey(Schema.Boolean),
                characterSpacing: Schema.optionalKey(Schema.Number),
                checkCharacter: Schema.optionalKey(
                  Schema.Literals(['&#10003;', '&#10004;', '&#10006;', '&#10007;', '&#10008;']),
                ),
                checkColor: Schema.optionalKey(Schema.String),
                checkColorFieldName: Schema.optionalKey(Schema.String),
                checkColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                color: Schema.optionalKey(Schema.String),
                colorFieldName: Schema.optionalKey(Schema.String),
                colorFieldRequired: Schema.optionalKey(Schema.Boolean),
                comb: Schema.optionalKey(Schema.Boolean),
                combNumberOfCells: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                ),
                combValueOffset: Schema.optionalKey(Schema.Number),
                combinedFieldFormat: Schema.optionalKey(Schema.String),
                combinedFieldNames: Schema.optionalKey(Schema.String),
                combinedFieldSeparator: Schema.optionalKey(Schema.String),
                combinedFieldType: Schema.optionalKey(Schema.String),
                condition: Schema.optionalKey(Schema.String),
                currency: Schema.optionalKey(Schema.Boolean),
                dateTimeFormat: Schema.optionalKey(Schema.String),
                decimalPlaces: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                ),
                default: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                displayType: Schema.optionalKey(
                  Schema.Literals(['text', 'check', 'qrcode', 'barcode', 'image', 'shape']),
                ),
                exclusiveMaximum: Schema.optionalKey(Schema.Boolean),
                exclusiveMinimum: Schema.optionalKey(Schema.Boolean),
                falseText: Schema.optionalKey(Schema.String),
                fontSize: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                height: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                hidden: Schema.optionalKey(Schema.Boolean),
                id: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                imageGravity: Schema.optionalKey(
                  Schema.Literals([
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
                imageScaleType: Schema.optionalKey(Schema.Literals(['fit', 'fill', 'stretch'])),
                includeTime: Schema.optionalKey(Schema.Boolean),
                integer: Schema.optionalKey(Schema.Boolean),
                invertBooleanCondition: Schema.optionalKey(Schema.Boolean),
                maxLength: Schema.optionalKey(Schema.Number),
                maximum: Schema.optionalKey(Schema.Number),
                metadata: Schema.optionalKey(Schema.String),
                minLength: Schema.optionalKey(Schema.Number),
                minimum: Schema.optionalKey(Schema.Number),
                multiline: Schema.optionalKey(Schema.Boolean),
                multilineLines: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                ),
                name: Schema.String,
                numberConditionRangeExclusiveMax: Schema.optionalKey(Schema.Boolean),
                numberConditionRangeExclusiveMin: Schema.optionalKey(Schema.Boolean),
                numberConditionRangeMax: Schema.optionalKey(Schema.Number),
                numberConditionRangeMin: Schema.optionalKey(Schema.Number),
                numberConditionType: Schema.optionalKey(
                  Schema.Literals(['equals', 'range', 'gte', 'gt', 'lte', 'lt']),
                ),
                opacity: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                ),
                optionList: Schema.optionalKey(Schema.String),
                overflow: Schema.optionalKey(Schema.Literals(['shrink_to_fit', 'truncate'])),
                page: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)),
                placeholder: Schema.optionalKey(Schema.String),
                qrcodeColor: Schema.optionalKey(Schema.String),
                qrcodeColorFieldName: Schema.optionalKey(Schema.String),
                qrcodeColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                required: Schema.optionalKey(Schema.Boolean),
                rotation: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(360),
                  ),
                ),
                shapeBorderColor: Schema.optionalKey(Schema.String),
                shapeBorderColorFieldName: Schema.optionalKey(Schema.String),
                shapeBorderColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                shapeBorderWidth: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                ),
                shapeFillColor: Schema.optionalKey(Schema.String),
                shapeFillColorFieldName: Schema.optionalKey(Schema.String),
                shapeFillColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                shapeType: Schema.optionalKey(
                  Schema.Literals(['square', 'rectangle', 'circle', 'ellipse']),
                ),
                signatureAllowDraw: Schema.optionalKey(Schema.Boolean),
                signatureAllowType: Schema.optionalKey(Schema.Boolean),
                static: Schema.optionalKey(Schema.Boolean),
                strikethrough: Schema.optionalKey(Schema.Boolean),
                stringConditionType: Schema.optionalKey(
                  Schema.Literals(['equals', 'contains', 'starts_with', 'ends_with', 'regex']),
                ),
                title: Schema.optionalKey(Schema.String),
                trueText: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(
                  Schema.Literals([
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
                typeface: Schema.optionalKey(Schema.String),
                uppercase: Schema.optionalKey(Schema.Boolean),
                vAlignment: Schema.optionalKey(Schema.Literals(['bottom', 'center', 'top'])),
                width: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                x: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                y: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'alignment',
                    'autoCalculateMaxLength',
                    'backgroundColor',
                    'backgroundColorFieldName',
                    'backgroundColorFieldRequired',
                    'barcodeSymbology',
                    'bold',
                    'characterSpacing',
                    'checkCharacter',
                    'checkColor',
                    'checkColorFieldName',
                    'checkColorFieldRequired',
                    'color',
                    'colorFieldName',
                    'colorFieldRequired',
                    'comb',
                    'combNumberOfCells',
                    'combValueOffset',
                    'combinedFieldFormat',
                    'combinedFieldNames',
                    'combinedFieldSeparator',
                    'combinedFieldType',
                    'condition',
                    'currency',
                    'dateTimeFormat',
                    'decimalPlaces',
                    'default',
                    'description',
                    'displayType',
                    'exclusiveMaximum',
                    'exclusiveMinimum',
                    'falseText',
                    'fontSize',
                    'height',
                    'hidden',
                    'id',
                    'imageGravity',
                    'imageScaleType',
                    'includeTime',
                    'integer',
                    'invertBooleanCondition',
                    'maxLength',
                    'maximum',
                    'metadata',
                    'minLength',
                    'minimum',
                    'multiline',
                    'multilineLines',
                    'name',
                    'numberConditionRangeExclusiveMax',
                    'numberConditionRangeExclusiveMin',
                    'numberConditionRangeMax',
                    'numberConditionRangeMin',
                    'numberConditionType',
                    'opacity',
                    'optionList',
                    'overflow',
                    'page',
                    'placeholder',
                    'qrcodeColor',
                    'qrcodeColorFieldName',
                    'qrcodeColorFieldRequired',
                    'required',
                    'rotation',
                    'shapeBorderColor',
                    'shapeBorderColorFieldName',
                    'shapeBorderColorFieldRequired',
                    'shapeBorderWidth',
                    'shapeFillColor',
                    'shapeFillColorFieldName',
                    'shapeFillColorFieldRequired',
                    'shapeType',
                    'signatureAllowDraw',
                    'signatureAllowType',
                    'static',
                    'strikethrough',
                    'stringConditionType',
                    'title',
                    'trueText',
                    'type',
                    'typeface',
                    'uppercase',
                    'vAlignment',
                    'width',
                    'x',
                    'y',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    allow_additional_properties: Schema.Boolean,
                    description: Schema.NullOr(Schema.String),
                    document_url: Schema.NullOr(Schema.String),
                    editable_submissions: Schema.Boolean,
                    expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
                    expire_after: Schema.Number,
                    expire_submissions: Schema.Boolean,
                    id: Schema.String,
                    locked: Schema.Boolean,
                    name: Schema.NullOr(Schema.String),
                    page_dimensions: Schema.NullOr(
                      Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
                    ),
                    parent_folder_id: Schema.NullOr(Schema.String),
                    path: Schema.String,
                    permanent_document_url: Schema.NullOr(Schema.String),
                    public_submissions: Schema.Boolean,
                    public_web_form: Schema.Boolean,
                    redirect_url: Schema.NullOr(Schema.String),
                    slack_webhook_url: Schema.NullOr(Schema.String),
                    template_type: Schema.String,
                    webhook_url: Schema.NullOr(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'folder not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Copy a Template',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          parent_folder_id: Schema.String,
        }).annotate({
          jsonSchemaExamples: [
            { name: 'Copied Template Name', parent_folder_id: 'fld_000000000000000001' },
          ],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    allow_additional_properties: Schema.Boolean,
                    description: Schema.NullOr(Schema.String),
                    document_url: Schema.NullOr(Schema.String),
                    editable_submissions: Schema.Boolean,
                    expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
                    expire_after: Schema.Number,
                    expire_submissions: Schema.Boolean,
                    id: Schema.String,
                    locked: Schema.Boolean,
                    name: Schema.NullOr(Schema.String),
                    page_dimensions: Schema.NullOr(
                      Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
                    ),
                    parent_folder_id: Schema.NullOr(Schema.String),
                    path: Schema.String,
                    permanent_document_url: Schema.NullOr(Schema.String),
                    public_submissions: Schema.Boolean,
                    public_web_form: Schema.Boolean,
                    redirect_url: Schema.NullOr(Schema.String),
                    slack_webhook_url: Schema.NullOr(Schema.String),
                    template_type: Schema.String,
                    webhook_url: Schema.NullOr(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'folder not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Move Template to folder',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ parent_folder_id: Schema.String }).annotate({
          jsonSchemaExamples: [{ parent_folder_id: 'fld_000000000000000001' }],
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      $schema: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      additionalProperties: Schema.optionalKey(Schema.Boolean),
                      definitions: Schema.Struct({}).pipe(
                        Schema.withDecodingDefault(Effect.succeed({})),
                      ),
                      description: Schema.optionalKey(Schema.String),
                      id: Schema.optionalKey(Schema.String),
                      properties: Schema.optionalKey(Schema.Struct({})),
                      required: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      title: Schema.optionalKey(Schema.String),
                      type: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          '$schema',
                          'additionalProperties',
                          'definitions',
                          'description',
                          'id',
                          'properties',
                          'required',
                          'title',
                          'type',
                        ].includes(key),
                      ),
                    ),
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
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Template not found.', status: 'error' } } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'template not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Fetch the JSON schema for a template',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    limit: Schema.Number,
                    next_cursor: Schema.NullOr(Schema.String),
                    submissions: Schema.Array(SubmissionSchema),
                  }),
                ),
              ),
            },
          },
          description: 'listing submissions',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'invalid template id',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'List all submissions for a given template',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          created_after: Schema.optionalKey(Schema.String),
          created_before: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          include_data: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(Schema.Array(Schema.String)),
                    status: Schema.Literals(['success', 'error']),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(InvalidRequestSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Generates a new PDF',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          css: Schema.optionalKey(Schema.String),
          data: Schema.Struct({}),
          data_requests: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_second_factor_type: Schema.optionalKey(
                  Schema.Literals([
                    'none',
                    'phone_number',
                    'totp',
                    'mobile_push',
                    'security_key',
                    'fingerprint',
                  ]),
                ),
                auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_type: Schema.Literals([
                  'none',
                  'password',
                  'oauth',
                  'email_link',
                  'phone_number',
                  'ldap',
                  'saml',
                ]),
                auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                email: Schema.NullOr(Schema.String),
                fields: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                metadata: Schema.optionalKey(Schema.Struct({})),
                name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          field_overrides: Schema.optionalKey(Schema.Struct({})),
          html: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Struct({})),
          password: Schema.optionalKey(Schema.String),
          test: Schema.optionalKey(Schema.Boolean),
        }).annotate({
          jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      errors: Schema.optionalKey(Schema.Array(Schema.String)),
                      status: Schema.Literals(['success', 'error']),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'invalid JSON',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InvalidRequestSchema))),
            },
          },
          description: 'invalid requests',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Generates multiple PDFs',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          css: Schema.optionalKey(Schema.String),
          data: Schema.Struct({}),
          data_requests: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_second_factor_type: Schema.optionalKey(
                  Schema.Literals([
                    'none',
                    'phone_number',
                    'totp',
                    'mobile_push',
                    'security_key',
                    'fingerprint',
                  ]),
                ),
                auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_type: Schema.Literals([
                  'none',
                  'password',
                  'oauth',
                  'email_link',
                  'phone_number',
                  'ldap',
                  'saml',
                ]),
                auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                email: Schema.NullOr(Schema.String),
                fields: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                metadata: Schema.optionalKey(Schema.Struct({})),
                name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          html: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Struct({})),
          test: Schema.optionalKey(Schema.Boolean),
        }).annotate({
          jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    allow_additional_properties: Schema.Boolean,
                    defaults: Schema.Struct({
                      color: Schema.NullOr(Schema.String),
                      fontSize: Schema.Number,
                      typeface: Schema.String,
                    }),
                    demo: Schema.Boolean,
                    description: Schema.NullOr(Schema.String),
                    document_filename: Schema.NullOr(Schema.String),
                    document_md5: Schema.NullOr(Schema.String),
                    document_parse_error: Schema.Boolean,
                    document_processed: Schema.Boolean,
                    document_state: Schema.String,
                    document_url: Schema.NullOr(Schema.String),
                    editable_submissions: Schema.Boolean,
                    embed_domains: Schema.NullOr(Schema.Array(Schema.String)),
                    encrypt_pdfs: Schema.Boolean,
                    encrypt_pdfs_password: Schema.NullOr(Schema.String),
                    expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
                    expire_after: Schema.Number,
                    expire_submissions: Schema.Boolean,
                    field_order: Schema.Array(Schema.Array(Schema.Number)),
                    fields: Schema.Struct({}),
                    first_template: Schema.Boolean,
                    footer_html: Schema.NullOr(Schema.String),
                    header_html: Schema.NullOr(Schema.String),
                    html: Schema.NullOr(Schema.String),
                    id: Schema.String,
                    locked: Schema.Boolean,
                    name: Schema.NullOr(Schema.String),
                    page_count: Schema.Number,
                    page_dimensions: Schema.NullOr(
                      Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
                    ),
                    parent_folder_id: Schema.NullOr(Schema.String),
                    path: Schema.String,
                    permanent_document_url: Schema.NullOr(Schema.String),
                    public_submissions: Schema.Boolean,
                    public_web_form: Schema.Boolean,
                    redirect_url: Schema.NullOr(Schema.String),
                    scss: Schema.NullOr(Schema.String),
                    shared_field_data: Schema.Struct({}),
                    slack_webhook_url: Schema.NullOr(Schema.String),
                    template_type: Schema.String,
                    webhook_url: Schema.NullOr(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Template not found.', status: 'error' } } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'template not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Fetch the full template attributes',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'json',
      z
        .object({ parent_folder_id: z.string() })
        .meta({ examples: [{ parent_folder_id: 'fld_000000000000000001' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/schema',
    sValidator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/submissions',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

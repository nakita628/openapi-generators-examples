import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/submissions',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

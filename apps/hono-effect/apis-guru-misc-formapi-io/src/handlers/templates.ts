import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/submissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

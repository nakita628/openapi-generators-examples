import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    tbValidator(
      'form',
      Type.Object({
        'template[document]': Type.String({ examples: ['<Uploaded File>'] }),
        'template[name]': Type.String({ examples: ['Test Template'] }),
        'template[parent_folder_id]': Type.Optional(
          Type.String({ examples: ['fld_000000000000000001'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_id/add_fields',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          fields: Type.Array(
            Type.Object(
              {
                alignment: Type.Optional(
                  Type.Union([Type.Literal('left'), Type.Literal('center'), Type.Literal('right')]),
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
                  Type.Union([Type.Literal('fit'), Type.Literal('fill'), Type.Literal('stretch')]),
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
                  Type.Union([Type.Literal('bottom'), Type.Literal('center'), Type.Literal('top')]),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/copy',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.Optional(Type.String()), parent_folder_id: Type.String() },
        {
          examples: [{ name: 'Copied Template Name', parent_folder_id: 'fld_000000000000000001' }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/move',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { parent_folder_id: Type.String() },
        { examples: [{ parent_folder_id: 'fld_000000000000000001' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/schema',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/submissions',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/submissions',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/submissions/batch',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id?full=true',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

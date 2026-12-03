import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    sValidator(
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
    sValidator(
      'form',
      type({
        'template[document]': 'File',
        'template[name]': 'string',
        'template[parent_folder_id]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/templates/:template_id', sValidator('param', type({ template_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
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
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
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
    sValidator('param', type({ template_id: 'string' })),
    sValidator('json', type({ 'name?': 'string', parent_folder_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/move',
    sValidator('param', type({ template_id: 'string' })),
    sValidator('json', type({ parent_folder_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/schema',
    sValidator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/submissions',
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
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
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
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
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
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
    sValidator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

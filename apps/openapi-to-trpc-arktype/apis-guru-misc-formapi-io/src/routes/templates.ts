import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      type({
        'query?': 'string',
        'parent_folder_id?': 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(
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
          page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
            'null',
          ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(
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
        page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
          'null',
        ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateId: t.procedure
    .input(
      type({
        template_id: 'string',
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
    )
    .output(type({ 'errors?': 'string[]', status: "'success' | 'error'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateIdAddFields: t.procedure
    .input(
      type({
        template_id: 'string',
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
    )
    .output(
      type({
        'errors?': 'string[]',
        'new_field_ids?': 'number.integer[]',
        status: "'success' | 'error'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdCopy: t.procedure
    .input(type({ template_id: 'string', 'name?': 'string', parent_folder_id: 'string' }))
    .output(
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
        page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
          'null',
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdMove: t.procedure
    .input(type({ template_id: 'string', parent_folder_id: 'string' }))
    .output(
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
        page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
          'null',
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdSchema: t.procedure
    .input(type({ template_id: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdSubmissions: t.procedure
    .input(
      type({
        template_id: 'string',
        'cursor?': 'string',
        'limit?': 'number',
        'created_after?': 'string',
        'created_before?': 'string',
        'type?': 'string',
        'include_data?': 'boolean',
      }),
    )
    .output(
      type({
        limit: 'number',
        next_cursor: 'string | null',
        submissions: type(SubmissionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdSubmissions: t.procedure
    .input(
      type({
        template_id: 'string',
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
    )
    .output(
      type({ 'errors?': 'string[]', status: "'success' | 'error'", submission: SubmissionSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdSubmissionsBatch: t.procedure
    .input(
      type({
        template_id: 'string',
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
    )
    .output(
      type(
        type({
          'errors?': 'string[]',
          status: "'success' | 'error'",
          submission: SubmissionSchema,
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdFullTrue: t.procedure
    .input(type({ template_id: 'string' }))
    .output(
      type({
        allow_additional_properties: 'boolean',
        defaults: type({ color: 'string | null', fontSize: 'number', typeface: 'string' }),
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
        page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
          'null',
        ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

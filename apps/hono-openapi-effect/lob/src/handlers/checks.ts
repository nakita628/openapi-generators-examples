import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DateFilterSchema,
  MetadataSchema,
  AdrIdSchema,
  ResourceDescriptionSchema,
  BankIdNoDescriptionSchema,
  SendDateSchema,
  TmplIdSchema,
  StatusSchema,
  InlineAddressUsSchema,
  HtmlStringSchema,
  RemoteFileUrlSchema,
  BillingGroupIdSchema,
  LocalFilePathSchema,
  ChkUseTypeSchema,
  ChkIdSchema,
  CheckInputToSchema,
  CheckBottomSchema,
  ServiceRequestNumberSchema,
  CheckEditableSchema,
  MailpieceErrorResponse,
  AllChecksResponse,
  PostCheckResponse,
  CheckCanceledResponse,
} from '../components'

export const checksHandler = new Hono()
  .get(
    '/checks',
    describeRoute({
      operationId: 'checks_list',
      summary: 'List',
      description:
        'Returns a list of your checks. The checks are returned sorted by creation date, with the most recently created checks appearing first.',
      tags: ['Checks'],
      responses: { '200': AllChecksResponse, default: MailpieceErrorResponse },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          date_created: Schema.optionalKey(DateFilterSchema),
          metadata: Schema.optionalKey(MetadataSchema),
          scheduled: Schema.optionalKey(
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
          send_date: Schema.optionalKey(SendDateSchema),
          mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
            .annotate({
              description:
                'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
            }),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
              send_date: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          status: Schema.optionalKey(StatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checks',
    describeRoute({
      operationId: 'check_create',
      summary: 'Create',
      description: 'Creates a new check with the provided properties.',
      tags: ['Checks'],
      responses: { '200': PostCheckResponse, default: MailpieceErrorResponse },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idempotency_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CheckEditableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Unknown.check(
            Schema.makeFilter((input) =>
              Schema.is(
                (() => {
                  const M0 = Schema.Struct({
                    ...Schema.Struct({
                      description: Schema.optionalKey(ResourceDescriptionSchema),
                      metadata: Schema.optionalKey(MetadataSchema),
                      merge_variables: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
                        ).annotate({
                          description:
                            'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                        }),
                      ),
                      send_date: Schema.optionalKey(SendDateSchema),
                    }).fields,
                    ...Schema.Struct({
                      mail_type: Schema.Literal('usps_first_class')
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                        .annotate({ description: 'Checks must be sent `usps_first_class`' }),
                      memo: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 40, {
                              expected: 'a string of at most 40 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'Text to include on the memo line of the check.',
                        }),
                      ),
                      check_number: Schema.optionalKey(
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
                            Schema.isLessThanOrEqualTo(500000000),
                          )
                          .annotate({
                            description:
                              'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                          }),
                      ),
                      message: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 400, {
                            expected: 'a string of at most 400 characters',
                          }),
                        ).annotate({
                          description:
                            'Max of 400 characters to be included at the bottom of the check page.',
                        }),
                      ),
                      use_type: Schema.optionalKey(ChkUseTypeSchema),
                    }).fields,
                  })
                  const M1 = CheckInputToSchema
                  const M2 = Schema.StructWithRest(
                    Schema.Struct({
                      from: Schema.Union([AdrIdSchema, InlineAddressUsSchema]).annotate({
                        description:
                          'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                      }),
                      bank_account: (() => {
                        const M0 = BankIdNoDescriptionSchema
                        const M1 = Schema.String.annotate({
                          description: 'The id for a verified bank account.',
                        })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      amount: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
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
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          Schema.isLessThanOrEqualTo(999999.99),
                        )
                        .annotate({
                          description:
                            'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                        }),
                      logo: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(
                            Schema.isPattern(
                              /^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/,
                            ),
                          ),
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/,
                            ),
                          ),
                        ]).annotate({
                          description:
                            'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                        }),
                      ),
                      check_bottom: Schema.optionalKey(CheckBottomSchema),
                      attachment: Schema.optionalKey(
                        Schema.Union([
                          HtmlStringSchema,
                          TmplIdSchema,
                          RemoteFileUrlSchema,
                          LocalFilePathSchema,
                        ]).annotate({
                          description:
                            'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                        }),
                      ),
                      billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
                      use_type: ChkUseTypeSchema,
                      service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
                      print_speed: Schema.NullOr(Schema.Literal('core'))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
                        .annotate({
                          description:
                            'A string designating the mail speed type:\n* `core` - 2 production business days\n',
                        }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
                  const isAll = (
                    input: unknown,
                  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                          Schema.decodeUnknownEffect(M2)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              )(input),
            ),
          ),
          Schema.Unknown.check(
            Schema.makeFilter((input) =>
              Schema.is(
                (() => {
                  const M0 = Schema.Struct({
                    ...Schema.Struct({
                      description: Schema.optionalKey(ResourceDescriptionSchema),
                      metadata: Schema.optionalKey(MetadataSchema),
                      merge_variables: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
                        ).annotate({
                          description:
                            'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                        }),
                      ),
                      send_date: Schema.optionalKey(SendDateSchema),
                    }).fields,
                    ...Schema.Struct({
                      mail_type: Schema.Literal('usps_first_class')
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                        .annotate({ description: 'Checks must be sent `usps_first_class`' }),
                      memo: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 40, {
                              expected: 'a string of at most 40 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'Text to include on the memo line of the check.',
                        }),
                      ),
                      check_number: Schema.optionalKey(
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
                            Schema.isLessThanOrEqualTo(500000000),
                          )
                          .annotate({
                            description:
                              'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                          }),
                      ),
                      message: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 400, {
                            expected: 'a string of at most 400 characters',
                          }),
                        ).annotate({
                          description:
                            'Max of 400 characters to be included at the bottom of the check page.',
                        }),
                      ),
                      use_type: Schema.optionalKey(ChkUseTypeSchema),
                    }).fields,
                  })
                  const M1 = CheckInputToSchema
                  const M2 = Schema.StructWithRest(
                    Schema.Struct({
                      from: Schema.Union([AdrIdSchema, InlineAddressUsSchema]).annotate({
                        description:
                          'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                      }),
                      bank_account: (() => {
                        const M0 = BankIdNoDescriptionSchema
                        const M1 = Schema.String.annotate({
                          description: 'The id for a verified bank account.',
                        })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      amount: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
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
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          Schema.isLessThanOrEqualTo(999999.99),
                        )
                        .annotate({
                          description:
                            'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                        }),
                      logo: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(
                            Schema.isPattern(
                              /^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/,
                            ),
                          ),
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/,
                            ),
                          ),
                        ]).annotate({
                          description:
                            'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                        }),
                      ),
                      check_bottom: Schema.optionalKey(CheckBottomSchema),
                      attachment: Schema.optionalKey(
                        Schema.Union([
                          HtmlStringSchema,
                          TmplIdSchema,
                          RemoteFileUrlSchema,
                          LocalFilePathSchema,
                        ]).annotate({
                          description:
                            'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                        }),
                      ),
                      billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
                      use_type: ChkUseTypeSchema,
                      service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
                      print_speed: Schema.NullOr(Schema.Literal('core'))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
                        .annotate({
                          description:
                            'A string designating the mail speed type:\n* `core` - 2 production business days\n',
                        }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
                  const isAll = (
                    input: unknown,
                  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                          Schema.decodeUnknownEffect(M2)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              )(input),
            ),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:chk_id',
    describeRoute({
      operationId: 'check_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing check. You need only supply the unique check identifier that was returned upon check creation.',
      tags: ['Checks'],
      responses: {
        '200': {
          description: 'Returns a check object',
          content: { $ref: '#/components/mediaTypes/check' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ chk_id: ChkIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checks/:chk_id',
    describeRoute({
      operationId: 'check_cancel',
      summary: 'Cancel',
      description:
        'Completely removes a check from production. This can only be done if the check has a `send_date` and the `send_date` has not yet passed. If the check is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
      tags: ['Checks'],
      responses: { '200': CheckCanceledResponse, default: MailpieceErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ chk_id: ChkIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )

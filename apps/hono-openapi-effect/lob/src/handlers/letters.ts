import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DateFilterSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
  SendDateSchema,
  CampaignIdSchema,
  StatusSchema,
  InputToSchema,
  InputFromSchema,
  BillingGroupIdSchema,
  CardIdSchema,
  ExtraServiceSchema,
  ServiceRequestNumberSchema,
  UserProvidedSchema,
  LtrIdSchema,
  LtrUseTypeSchema,
  LtrFileSchema,
  LetterEditableSchema,
  MailpieceErrorResponse,
  LetterDeletedResponse,
  AllLettersResponse,
  PostLetterResponse,
} from '../components'

export const lettersHandler = new Hono()
  .get(
    '/letters/:ltr_id',
    describeRoute({
      operationId: 'letter_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing letter. You need only supply the unique letter identifier that was returned upon letter creation.',
      tags: ['Letters'],
      responses: {
        '200': {
          description: 'Returns a letter object',
          content: { $ref: '#/components/mediaTypes/letter' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ltr_id: LtrIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/letters/:ltr_id',
    describeRoute({
      operationId: 'letter_cancel',
      summary: 'Cancel',
      description:
        'Completely removes a letter from production. This can only be done if the letter has a `send_date` and the `send_date` has not yet passed. If the letter is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
      tags: ['Letters'],
      responses: { '200': LetterDeletedResponse, default: MailpieceErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ltr_id: LtrIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/letters',
    describeRoute({
      operationId: 'letters_list',
      summary: 'List',
      description:
        'Returns a list of your letters. The letters are returned sorted by creation date, with the most recently created letters appearing first.',
      tags: ['Letters'],
      responses: { '200': AllLettersResponse, default: MailpieceErrorResponse },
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
          campaign_id: Schema.optionalKey(CampaignIdSchema),
          status: Schema.optionalKey(StatusSchema),
          color: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/letters',
    describeRoute({
      operationId: 'letter_create',
      summary: 'Create',
      description: 'Creates a new letter given information',
      tags: ['Letters'],
      responses: { '200': PostLetterResponse, default: MailpieceErrorResponse },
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
          'lob-version': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)).annotate({
              jsonSchemaExamples: ['2024-01-01'],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LetterEditableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = InputToSchema
          const M1 = InputFromSchema
          const M2 = Schema.Struct({
            description: Schema.optionalKey(ResourceDescriptionSchema),
            metadata: Schema.optionalKey(MetadataSchema),
            mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
              .annotate({
                description:
                  'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
              }),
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
            print_speed: Schema.NullOr(Schema.Literal('core'))
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
              .annotate({
                description:
                  'A string designating the mail speed type:\n* `core` - 2 production business days\n',
              }),
          })
          const M3 = Schema.StructWithRest(
            Schema.Struct({
              file: LtrFileSchema,
              extra_service: Schema.optionalKey(ExtraServiceSchema),
              cards: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(CardIdSchema).check(
                            Schema.isMinLength(0),
                            Schema.isMaxLength(1),
                          ),
                        ),
                      ),
                    ),
                  ),
                ).annotate({
                  description:
                    'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
                }),
              ),
              mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                .annotate({
                  description:
                    'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
                }),
              color: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description:
                    'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
                })
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
              double_sided: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                .annotate({
                  description:
                    'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
                }),
              address_placement: Schema.Literals([
                'top_first_page',
                'insert_blank_page',
                'bottom_first_page_center',
                'bottom_first_page',
              ])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('top_first_page')))
                .annotate({
                  description:
                    'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
                }),
              return_envelope: Schema.Union([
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
                Schema.String,
              ])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                .annotate({
                  description:
                    'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
                }),
              perforated_page: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ).annotate({
                  description:
                    'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
                }),
              ),
              custom_envelope: Schema.optionalKey(UserProvidedSchema),
              billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
              qr_code: Schema.optionalKey(
                Schema.Struct({
                  position: Schema.Literal('relative').annotate({
                    description:
                      "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
                  }),
                  top: Schema.optionalKey(
                    Schema.String.check(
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
                      .annotate({
                        description:
                          'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                      }),
                  ),
                  right: Schema.optionalKey(
                    Schema.String.check(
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
                      .annotate({
                        description:
                          'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                      }),
                  ),
                  left: Schema.optionalKey(
                    Schema.String.check(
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
                      .annotate({
                        description:
                          'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                      }),
                  ),
                  bottom: Schema.optionalKey(
                    Schema.String.check(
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
                      .annotate({
                        description:
                          'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                      }),
                  ),
                  redirect_url: Schema.String.annotate({
                    description:
                      'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
                  }),
                  width: Schema.String.check(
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
                    .annotate({
                      description:
                        'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                    }),
                  pages: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                    }),
                  ),
                  logo: Schema.optionalKey(
                    Schema.Struct({
                      url: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/,
                          ),
                        ).annotate({
                          description:
                            'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                    }),
                  ),
                  style: Schema.optionalKey(
                    Schema.Struct({
                      background_color: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                          description:
                            'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        }),
                      ),
                      foreground_color: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                          description:
                            'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        }),
                      ),
                    }).annotate({ description: 'Customizes the appearance of the QR code.' }),
                  ),
                }).annotate({
                  description:
                    'Customize and place a QR code on the creative at the required position.',
                }),
              ),
              use_type: LtrUseTypeSchema,
              service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
              fsc: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                .annotate({
                  description:
                    'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
                }),
              size: Schema.Literals(['us_letter', 'us_legal'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('us_letter')))
                .annotate({
                  description:
                    'Specifies the size of the letter. It accepts two values `us_letter` and `us_legal`. If the [Lob-Version header](#tag/Versioning-and-Changelog) in the request is set to `2024-01-01` and above, the `size` property is automatically included with the default value of `us_letter`, unless explicitly specified.\n\nPlease note that attempting to include the `size` property in the request with the `Lob-Version` header predating to `2024-01-01` will result in an error.\n',
                }),
              print_speed: Schema.NullOr(Schema.Literal('core'))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
                .annotate({
                  description:
                    'A string designating the mail speed type:\n* `core` - 2 production business days\n',
                }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(Schema.makeFilter((input) => ['to', 'from'].every((key) => key in input)))
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

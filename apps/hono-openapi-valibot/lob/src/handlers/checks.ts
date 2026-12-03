import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DateFilterSchema,
  MetadataSchema,
  AdrIdSchema,
  ResourceDescriptionSchema,
  BankIdNoDescriptionSchema,
  SendDateSchema,
  MailTypeSchema,
  TmplIdSchema,
  StatusSchema,
  InlineAddressUsSchema,
  PrintSpeedSchema,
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
        scheduled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        send_date: v.optional(SendDateSchema),
        mail_type: v.optional(MailTypeSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                send_date: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        status: v.optional(StatusSchema),
      }),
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
      v.partial(
        v.object({
          idempotency_key: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        }),
      ),
    ),
    validator('json', CheckEditableSchema),
    validator(
      'form',
      v.union([
        v.intersect([
          v.any(),
          v.intersect([
            v.intersect([
              v.partial(
                v.object({
                  description: ResourceDescriptionSchema,
                  metadata: MetadataSchema,
                  merge_variables: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(v.object({})),
                    ),
                    v.description(
                      'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                    ),
                  ),
                  send_date: SendDateSchema,
                }),
              ),
              v.object({
                mail_type: v.pipe(
                  v.optional(v.literal('usps_first_class'), 'usps_first_class'),
                  v.description('Checks must be sent `usps_first_class`'),
                ),
                memo: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
                    v.description('Text to include on the memo line of the check.'),
                  ),
                ),
                check_number: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1, maximum: 500000000 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                      v.maxValue(500000000),
                    ),
                    v.description(
                      'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                    ),
                  ),
                ),
                message: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(400)),
                    v.description(
                      'Max of 400 characters to be included at the bottom of the check page.',
                    ),
                  ),
                ),
                use_type: v.optional(ChkUseTypeSchema),
              }),
            ]),
            CheckInputToSchema,
            v.pipe(
              v.looseObject({
                from: v.pipe(
                  v.union([AdrIdSchema, InlineAddressUsSchema]),
                  v.description(
                    'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                  ),
                ),
                bank_account: v.intersect([
                  BankIdNoDescriptionSchema,
                  v.pipe(v.string(), v.description('The id for a verified bank account.')),
                ]),
                amount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({
                      type: 'number',
                      minimum: -3.4028234663852886e38,
                      maximum: 999999.99,
                    }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                    v.maxValue(999999.99),
                  ),
                  v.description(
                    'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                  ),
                ),
                logo: v.optional(
                  v.pipe(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                      ),
                    ]),
                    v.description(
                      'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                    ),
                  ),
                ),
                check_bottom: v.optional(CheckBottomSchema),
                attachment: v.optional(
                  v.pipe(
                    v.union([
                      HtmlStringSchema,
                      TmplIdSchema,
                      RemoteFileUrlSchema,
                      LocalFilePathSchema,
                    ]),
                    v.description(
                      'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                    ),
                  ),
                ),
                billing_group_id: v.optional(BillingGroupIdSchema),
                use_type: ChkUseTypeSchema,
                service_request_number: v.optional(ServiceRequestNumberSchema),
                print_speed: v.optional(PrintSpeedSchema),
              }),
              v.check((input) => ['to'].every((key) => key in input)),
            ),
          ]),
        ]),
        v.intersect([
          v.any(),
          v.intersect([
            v.intersect([
              v.partial(
                v.object({
                  description: ResourceDescriptionSchema,
                  metadata: MetadataSchema,
                  merge_variables: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(v.object({})),
                    ),
                    v.description(
                      'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                    ),
                  ),
                  send_date: SendDateSchema,
                }),
              ),
              v.object({
                mail_type: v.pipe(
                  v.optional(v.literal('usps_first_class'), 'usps_first_class'),
                  v.description('Checks must be sent `usps_first_class`'),
                ),
                memo: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
                    v.description('Text to include on the memo line of the check.'),
                  ),
                ),
                check_number: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1, maximum: 500000000 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                      v.maxValue(500000000),
                    ),
                    v.description(
                      'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                    ),
                  ),
                ),
                message: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(400)),
                    v.description(
                      'Max of 400 characters to be included at the bottom of the check page.',
                    ),
                  ),
                ),
                use_type: v.optional(ChkUseTypeSchema),
              }),
            ]),
            CheckInputToSchema,
            v.pipe(
              v.looseObject({
                from: v.pipe(
                  v.union([AdrIdSchema, InlineAddressUsSchema]),
                  v.description(
                    'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                  ),
                ),
                bank_account: v.intersect([
                  BankIdNoDescriptionSchema,
                  v.pipe(v.string(), v.description('The id for a verified bank account.')),
                ]),
                amount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({
                      type: 'number',
                      minimum: -3.4028234663852886e38,
                      maximum: 999999.99,
                    }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                    v.maxValue(999999.99),
                  ),
                  v.description(
                    'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                  ),
                ),
                logo: v.optional(
                  v.pipe(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                      ),
                    ]),
                    v.description(
                      'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                    ),
                  ),
                ),
                check_bottom: v.optional(CheckBottomSchema),
                attachment: v.optional(
                  v.pipe(
                    v.union([
                      HtmlStringSchema,
                      TmplIdSchema,
                      RemoteFileUrlSchema,
                      LocalFilePathSchema,
                    ]),
                    v.description(
                      'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                    ),
                  ),
                ),
                billing_group_id: v.optional(BillingGroupIdSchema),
                use_type: ChkUseTypeSchema,
                service_request_number: v.optional(ServiceRequestNumberSchema),
                print_speed: v.optional(PrintSpeedSchema),
              }),
              v.check((input) => ['to'].every((key) => key in input)),
            ),
          ]),
        ]),
      ]),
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
    validator('param', v.object({ chk_id: ChkIdSchema })),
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
    validator('param', v.object({ chk_id: ChkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

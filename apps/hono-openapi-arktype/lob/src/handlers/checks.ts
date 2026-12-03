import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
        'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
        'status?': StatusSchema,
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
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'idempotency-key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    validator('json', CheckEditableSchema),
    validator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown').and(
            type(
              type(
                type(
                  type({
                    'description?': ResourceDescriptionSchema,
                    'metadata?': MetadataSchema,
                    'merge_variables?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(type({}))
                        .or('null')
                        .describe(
                          'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                        ),
                    ),
                    'send_date?': SendDateSchema,
                  }),
                ).and(
                  type({
                    'mail_type?': type("'usps_first_class'").describe(
                      'Checks must be sent `usps_first_class`',
                    ),
                    'memo?': type(
                      type('string').narrow(
                        (data, ctx) =>
                          [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
                      ),
                    )
                      .or('null')
                      .describe('Text to include on the memo line of the check.'),
                    'check_number?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1 & number.integer <= 500000000')
                      .describe(
                        'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                      ),
                    'message?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 400 || ctx.mustBe('at most 400 characters'),
                      )
                      .describe(
                        'Max of 400 characters to be included at the bottom of the check page.',
                      ),
                    'use_type?': ChkUseTypeSchema,
                  }),
                ),
              ).and(CheckInputToSchema),
            ).and(
              type({
                from: type(AdrIdSchema)
                  .or(InlineAddressUsSchema)
                  .describe(
                    'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                  ),
                bank_account: type(BankIdNoDescriptionSchema).and(
                  type('string').describe('The id for a verified bank account.'),
                ),
                amount: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .pipe(
                    type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .atMost(999999.99),
                  )
                  .describe(
                    'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                  ),
                'logo?': type(
                  type('string').and(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                )
                  .or(type('string').and(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/))
                  .describe(
                    'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                  ),
                'check_bottom?': CheckBottomSchema,
                'attachment?': type(
                  type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema),
                )
                  .or(LocalFilePathSchema)
                  .describe(
                    'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                  ),
                'billing_group_id?': BillingGroupIdSchema,
                use_type: ChkUseTypeSchema,
                'service_request_number?': ServiceRequestNumberSchema,
                'print_speed?': PrintSpeedSchema,
                to: 'unknown',
              }),
            ),
          ),
          type('unknown').and(
            type(
              type(
                type(
                  type({
                    'description?': ResourceDescriptionSchema,
                    'metadata?': MetadataSchema,
                    'merge_variables?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(type({}))
                        .or('null')
                        .describe(
                          'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                        ),
                    ),
                    'send_date?': SendDateSchema,
                  }),
                ).and(
                  type({
                    'mail_type?': type("'usps_first_class'").describe(
                      'Checks must be sent `usps_first_class`',
                    ),
                    'memo?': type(
                      type('string').narrow(
                        (data, ctx) =>
                          [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
                      ),
                    )
                      .or('null')
                      .describe('Text to include on the memo line of the check.'),
                    'check_number?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1 & number.integer <= 500000000')
                      .describe(
                        'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                      ),
                    'message?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 400 || ctx.mustBe('at most 400 characters'),
                      )
                      .describe(
                        'Max of 400 characters to be included at the bottom of the check page.',
                      ),
                    'use_type?': ChkUseTypeSchema,
                  }),
                ),
              ).and(CheckInputToSchema),
            ).and(
              type({
                from: type(AdrIdSchema)
                  .or(InlineAddressUsSchema)
                  .describe(
                    'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                  ),
                bank_account: type(BankIdNoDescriptionSchema).and(
                  type('string').describe('The id for a verified bank account.'),
                ),
                amount: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .pipe(
                    type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .atMost(999999.99),
                  )
                  .describe(
                    'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                  ),
                'logo?': type(
                  type('string').and(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                )
                  .or(type('string').and(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/))
                  .describe(
                    'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                  ),
                'check_bottom?': CheckBottomSchema,
                'attachment?': type(
                  type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema),
                )
                  .or(LocalFilePathSchema)
                  .describe(
                    'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                  ),
                'billing_group_id?': BillingGroupIdSchema,
                use_type: ChkUseTypeSchema,
                'service_request_number?': ServiceRequestNumberSchema,
                'print_speed?': PrintSpeedSchema,
                to: 'unknown',
              }),
            ),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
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
    validator('param', type({ chk_id: ChkIdSchema })),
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
    validator('param', type({ chk_id: ChkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

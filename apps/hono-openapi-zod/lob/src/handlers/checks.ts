import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
  InlineAddressUsChkSchema,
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        scheduled: z.stringbool().exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              send_date: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        status: StatusSchema.exactOptional(),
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
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
      }),
    ),
    validator('json', CheckEditableSchema),
    validator(
      'form',
      z.union([
        z.intersection(
          z.any(),
          z.intersection(
            z.intersection(
              z.intersection(
                z.object({
                  description: ResourceDescriptionSchema.exactOptional(),
                  metadata: MetadataSchema.exactOptional(),
                  merge_variables: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .object({})
                        .nullable()
                        .meta({
                          description:
                            'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                        }),
                    )
                    .exactOptional(),
                  send_date: SendDateSchema.exactOptional(),
                }),
                z.object({
                  mail_type: z
                    .literal('usps_first_class')
                    .default('usps_first_class')
                    .meta({ description: 'Checks must be sent `usps_first_class`' })
                    .exactOptional(),
                  memo: z
                    .string()
                    .max(40)
                    .nullable()
                    .meta({ description: 'Text to include on the memo line of the check.' })
                    .exactOptional(),
                  check_number: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1).max(500000000),
                    )
                    .meta({
                      description:
                        'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .max(400)
                    .meta({
                      description:
                        'Max of 400 characters to be included at the bottom of the check page.',
                    })
                    .exactOptional(),
                  use_type: ChkUseTypeSchema.exactOptional(),
                }),
              ),
              z.object({
                to: z
                  .union([AdrIdSchema, InlineAddressUsChkSchema])
                  .meta({
                    description:
                      'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
                  })
                  .exactOptional(),
              }),
            ),
            z
              .looseObject({
                from: z
                  .union([AdrIdSchema, InlineAddressUsSchema])
                  .meta({
                    description:
                      'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                  }),
                bank_account: z.intersection(
                  BankIdNoDescriptionSchema,
                  z.string().meta({ description: 'The id for a verified bank account.' }),
                ),
                amount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32().max(999999.99),
                  )
                  .meta({
                    description:
                      'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                  }),
                logo: z
                  .union([
                    z.string().regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                    z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                  ])
                  .meta({
                    description:
                      'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                  })
                  .exactOptional(),
                check_bottom: z
                  .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
                  .meta({
                    description:
                      'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
                  })
                  .exactOptional(),
                attachment: z
                  .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
                  .meta({
                    description:
                      'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                  })
                  .exactOptional(),
                billing_group_id: BillingGroupIdSchema.exactOptional(),
                use_type: ChkUseTypeSchema,
                service_request_number: ServiceRequestNumberSchema.exactOptional(),
                print_speed: PrintSpeedSchema.exactOptional(),
              })
              .refine((val) => ['to'].every((key) => key in val)),
          ),
        ),
        z.intersection(
          z.any(),
          z.intersection(
            z.intersection(
              z.intersection(
                z.object({
                  description: ResourceDescriptionSchema.exactOptional(),
                  metadata: MetadataSchema.exactOptional(),
                  merge_variables: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .object({})
                        .nullable()
                        .meta({
                          description:
                            'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                        }),
                    )
                    .exactOptional(),
                  send_date: SendDateSchema.exactOptional(),
                }),
                z.object({
                  mail_type: z
                    .literal('usps_first_class')
                    .default('usps_first_class')
                    .meta({ description: 'Checks must be sent `usps_first_class`' })
                    .exactOptional(),
                  memo: z
                    .string()
                    .max(40)
                    .nullable()
                    .meta({ description: 'Text to include on the memo line of the check.' })
                    .exactOptional(),
                  check_number: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1).max(500000000),
                    )
                    .meta({
                      description:
                        'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .max(400)
                    .meta({
                      description:
                        'Max of 400 characters to be included at the bottom of the check page.',
                    })
                    .exactOptional(),
                  use_type: ChkUseTypeSchema.exactOptional(),
                }),
              ),
              z.object({
                to: z
                  .union([AdrIdSchema, InlineAddressUsChkSchema])
                  .meta({
                    description:
                      'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
                  })
                  .exactOptional(),
              }),
            ),
            z
              .looseObject({
                from: z
                  .union([AdrIdSchema, InlineAddressUsSchema])
                  .meta({
                    description:
                      'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                  }),
                bank_account: z.intersection(
                  BankIdNoDescriptionSchema,
                  z.string().meta({ description: 'The id for a verified bank account.' }),
                ),
                amount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32().max(999999.99),
                  )
                  .meta({
                    description:
                      'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                  }),
                logo: z
                  .union([
                    z.string().regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                    z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                  ])
                  .meta({
                    description:
                      'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                  })
                  .exactOptional(),
                check_bottom: z
                  .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
                  .meta({
                    description:
                      'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
                  })
                  .exactOptional(),
                attachment: z
                  .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
                  .meta({
                    description:
                      'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                  })
                  .exactOptional(),
                billing_group_id: BillingGroupIdSchema.exactOptional(),
                use_type: ChkUseTypeSchema,
                service_request_number: ServiceRequestNumberSchema.exactOptional(),
                print_speed: PrintSpeedSchema.exactOptional(),
              })
              .refine((val) => ['to'].every((key) => key in val)),
          ),
        ),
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
    validator('param', z.object({ chk_id: ChkIdSchema })),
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
    validator('param', z.object({ chk_id: ChkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

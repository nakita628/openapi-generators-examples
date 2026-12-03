import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DateFilterSchema,
  MetadataSchema,
  AdrIdSchema,
  ResourceDescriptionSchema,
  AddressEditableIntlSchema,
  SendDateSchema,
  MailTypeSchema,
  TmplIdSchema,
  CampaignIdSchema,
  StatusSchema,
  InlineAddressUsSchema,
  PrintSpeedSchema,
  HtmlStringSchema,
  RemoteFileUrlSchema,
  BillingGroupIdSchema,
  AddressPlacementSchema,
  CardIdSchema,
  ExtraServiceSchema,
  ServiceRequestNumberSchema,
  UserProvidedSchema,
  LtrIdSchema,
  LtrUseTypeSchema,
  LtrSizeSchema,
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
    validator('param', z.object({ ltr_id: LtrIdSchema })),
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
    validator('param', z.object({ ltr_id: LtrIdSchema })),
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
        campaign_id: CampaignIdSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
        color: z.stringbool().exactOptional(),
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
      }),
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
        'lob-version': z
          .string()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
      }),
    ),
    validator('json', LetterEditableSchema),
    validator(
      'form',
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({
              to: z
                .union([
                  AdrIdSchema,
                  z.union([
                    InlineAddressUsSchema,
                    z.intersection(
                      z.intersection(
                        AddressEditableIntlSchema,
                        z
                          .looseObject({})
                          .refine((val) =>
                            ['address_line1', 'address_country'].every((key) => key in val),
                          ),
                      ),
                      z.union([z.any(), z.any()]),
                    ),
                  ]),
                ])
                .meta({
                  description:
                    'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
                })
                .exactOptional(),
            }),
            z.object({
              from: z
                .union([
                  AdrIdSchema,
                  z.union([
                    InlineAddressUsSchema,
                    z.intersection(
                      z.intersection(
                        AddressEditableIntlSchema,
                        z
                          .looseObject({})
                          .refine((val) =>
                            ['address_line1', 'address_country'].every((key) => key in val),
                          ),
                      ),
                      z.union([z.any(), z.any()]),
                    ),
                  ]),
                ])
                .meta({
                  description:
                    'Must either be an address ID or an inline object with correct address parameters. Must be a US address unless using a `custom_envelope`. All addresses will be standardized into uppercase without being modified by verification.',
                })
                .exactOptional(),
            }),
          ),
          z.object({
            description: ResourceDescriptionSchema.exactOptional(),
            metadata: MetadataSchema.exactOptional(),
            mail_type: MailTypeSchema.exactOptional(),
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
            print_speed: PrintSpeedSchema.exactOptional(),
          }),
        ),
        z
          .looseObject({
            file: z
              .union([
                HtmlStringSchema,
                TmplIdSchema,
                RemoteFileUrlSchema,
                z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/),
              ])
              .meta({
                description:
                  'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
              }),
            extra_service: ExtraServiceSchema.exactOptional(),
            cards: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(CardIdSchema).min(0).max(1),
                  )
                  .nullable()
                  .meta({
                    description:
                      'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
                  }),
              )
              .exactOptional(),
            mail_type: MailTypeSchema.exactOptional(),
            color: z
              .stringbool()
              .meta({
                description:
                  'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
              })
              .default(false),
            double_sided: z
              .stringbool()
              .default(true)
              .meta({
                description:
                  'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
              })
              .exactOptional(),
            address_placement: AddressPlacementSchema.exactOptional(),
            return_envelope: z
              .union([z.stringbool(), z.string()])
              .default(false)
              .meta({
                description:
                  'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
              })
              .exactOptional(),
            perforated_page: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({
                    description:
                      'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
                  }),
              )
              .exactOptional(),
            custom_envelope: UserProvidedSchema.exactOptional(),
            billing_group_id: BillingGroupIdSchema.exactOptional(),
            qr_code: z
              .object({
                position: z
                  .literal('relative')
                  .meta({
                    description:
                      "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
                  }),
                top: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({
                    description:
                      'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  })
                  .exactOptional(),
                right: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({
                    description:
                      'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  })
                  .exactOptional(),
                left: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({
                    description:
                      'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  })
                  .exactOptional(),
                bottom: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({
                    description:
                      'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  })
                  .exactOptional(),
                redirect_url: z
                  .string()
                  .meta({
                    description:
                      'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
                  }),
                width: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({
                    description:
                      'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                  }),
                pages: z
                  .string()
                  .meta({
                    description:
                      'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                  })
                  .exactOptional(),
                logo: z
                  .object({
                    url: z
                      .string()
                      .regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)
                      .meta({
                        description:
                          'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                  })
                  .exactOptional(),
                style: z
                  .object({
                    background_color: z
                      .string()
                      .regex(/^#[A-Fa-f0-9]{6}$/)
                      .meta({
                        description:
                          'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                      })
                      .exactOptional(),
                    foreground_color: z
                      .string()
                      .regex(/^#[A-Fa-f0-9]{6}$/)
                      .meta({
                        description:
                          'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Customizes the appearance of the QR code.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Customize and place a QR code on the creative at the required position.',
              })
              .exactOptional(),
            use_type: LtrUseTypeSchema,
            service_request_number: ServiceRequestNumberSchema.exactOptional(),
            fsc: z
              .stringbool()
              .default(false)
              .meta({
                description:
                  'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
              })
              .exactOptional(),
            size: LtrSizeSchema.exactOptional(),
            print_speed: PrintSpeedSchema.exactOptional(),
          })
          .refine((val) => ['to', 'from'].every((key) => key in val)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

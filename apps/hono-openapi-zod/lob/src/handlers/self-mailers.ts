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
  LocalFilePathSchema,
  SelfMailerSizeSchema,
  ServiceRequestNumberSchema,
  SfmIdSchema,
  SfmUseTypeSchema,
  SelfMailerEditableSchema,
  MailpieceErrorResponse,
  SelfMailerDeletedResponse,
  AllSelfMailersResponse,
  PostSelfMailerResponse,
} from '../components'

export const selfMailersHandler = new Hono()
  .get(
    '/self_mailers/:sfm_id',
    describeRoute({
      operationId: 'self_mailer_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing self_mailer. You need only supply the unique self_mailer identifier that was returned upon self_mailer creation.',
      tags: ['Self Mailers'],
      responses: {
        '200': {
          description: 'Returns a self_mailer object',
          content: { $ref: '#/components/mediaTypes/self_mailer' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', z.object({ sfm_id: SfmIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self_mailers/:sfm_id',
    describeRoute({
      operationId: 'self_mailer_delete',
      summary: 'Delete',
      description:
        'Completely removes a self mailer from production. This can only be done if the self mailer\'s `send_date` has not yet passed. If the self mailer is successfully canceled, you will not be charged for it. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
      tags: ['Self Mailers'],
      responses: { '200': SelfMailerDeletedResponse, default: MailpieceErrorResponse },
    }),
    validator('param', z.object({ sfm_id: SfmIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self_mailers',
    describeRoute({
      operationId: 'self_mailers_list',
      summary: 'List',
      description:
        'Returns a list of your self_mailers. The self_mailers are returned sorted by creation date, with the most recently created self_mailers appearing first.',
      tags: ['Self Mailers'],
      responses: { '200': AllSelfMailersResponse, default: MailpieceErrorResponse },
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
        size: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SelfMailerSizeSchema),
          )
          .exactOptional(),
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
        campaign_id: CampaignIdSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self_mailers',
    describeRoute({
      operationId: 'self_mailer_create',
      summary: 'Create',
      description: 'Creates a new self_mailer given information',
      tags: ['Self Mailers'],
      responses: { '200': PostSelfMailerResponse, default: MailpieceErrorResponse },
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
    validator('json', SelfMailerEditableSchema),
    validator(
      'form',
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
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
              z.object({ size: SelfMailerSizeSchema.exactOptional() }),
            ),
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
          ),
          z.object({
            from: z
              .union([AdrIdSchema, InlineAddressUsSchema])
              .meta({
                description:
                  '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
              })
              .exactOptional(),
          }),
        ),
        z
          .looseObject({
            inside: z
              .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
              .meta({
                description:
                  'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
              }),
            outside: z
              .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
              .meta({
                description:
                  'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
              }),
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
            use_type: SfmUseTypeSchema,
            service_request_number: ServiceRequestNumberSchema.exactOptional(),
            fsc: z
              .stringbool()
              .default(false)
              .meta({
                description:
                  'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
              })
              .exactOptional(),
            print_speed: PrintSpeedSchema.exactOptional(),
          })
          .refine((val) => ['to'].every((key) => key in val)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

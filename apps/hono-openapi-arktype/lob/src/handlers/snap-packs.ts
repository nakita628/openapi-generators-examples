import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DateFilterSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
  SendDateSchema,
  MailTypeSchema,
  TmplIdSchema,
  CampaignIdSchema,
  StatusSchema,
  InputToSchema,
  PrintSpeedSchema,
  HtmlStringSchema,
  RemoteFileUrlSchema,
  BillingGroupIdSchema,
  LocalFilePathSchema,
  InputFromUsSchema,
  SnapPackIdSchema,
  SnapPackSizeSchema,
  SnapPackUseTypeSchema,
  SnapPackEditableSchema,
  MailpieceErrorResponse,
  SnapPackDeletedResponse,
  AllSnapPacksResponse,
  PostSnapPackResponse,
} from '../components'

export const snapPacksHandler = new Hono()
  .get(
    '/snap_packs/:snap_pack_id',
    describeRoute({
      operationId: 'snap_pack_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing snap_pack. You need to only supply the unique snap_pack identifier that was returned upon snap_pack creation.',
      tags: ['Snap Packs'],
      responses: {
        '200': {
          description: 'Returns a snap_pack object',
          content: { $ref: '#/components/mediaTypes/snap_pack' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', type({ snap_pack_id: SnapPackIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snap_packs/:snap_pack_id',
    describeRoute({
      operationId: 'snap_pack_delete',
      summary: 'Delete',
      description:
        "Completely removes a snap pack from production. This can only be done if the snap pack's `send_date` has not yet passed. If the snap pack is successfully canceled, you will not be charged for it.",
      tags: ['Snap Packs'],
      responses: { '200': SnapPackDeletedResponse, default: MailpieceErrorResponse },
    }),
    validator('param', type({ snap_pack_id: SnapPackIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snap_packs',
    describeRoute({
      operationId: 'snap_packs_list',
      summary: 'List',
      description:
        'Returns a list of your snap_packs. The snap_packs are returned sorted by creation date, with the most recently created snap_packs appearing first.',
      tags: ['Snap Packs'],
      responses: { '200': AllSnapPacksResponse, default: MailpieceErrorResponse },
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
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
        'campaign_id?': CampaignIdSchema,
        'status?': StatusSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snap_packs',
    describeRoute({
      operationId: 'snap_pack_create',
      summary: 'Create',
      description: 'Creates a new snap_pack given information',
      tags: ['Snap Packs'],
      responses: { '200': PostSnapPackResponse, default: MailpieceErrorResponse },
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
    validator('json', SnapPackEditableSchema),
    validator(
      'form',
      type(
        type(
          type(
            type(
              type({
                'description?': ResourceDescriptionSchema,
                'metadata?': MetadataSchema,
                'mail_type?': MailTypeSchema,
                'merge_variables?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(type({}))
                    .or('null')
                    .describe(
                      'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                    ),
                ),
                'send_date?': SendDateSchema,
                'print_speed?': PrintSpeedSchema,
              }),
            ).and(type({ 'size?': SnapPackSizeSchema })),
          ).and(InputToSchema),
        ).and(InputFromUsSchema),
      ).and(
        type({
          inside: type(type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema))
            .or(LocalFilePathSchema)
            .describe(
              'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
            ),
          outside: type(type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema))
            .or(LocalFilePathSchema)
            .describe(
              'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
            ),
          'billing_group_id?': BillingGroupIdSchema,
          use_type: SnapPackUseTypeSchema,
          'color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
            ),
          'qr_code?': type({
            position: type("'relative'").describe(
              "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
            ),
            'top?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe(
                'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
              ),
            'right?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe(
                'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
              ),
            'left?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe(
                'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
              ),
            'bottom?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe(
                'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
              ),
            redirect_url: type('string').describe(
              'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
            ),
            width: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe(
                'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
              ),
            'pages?': type('string').describe(
              'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
            ),
            'logo?': type({
              'url?': type('string')
                .and(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)
                .describe(
                  'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                ),
            }).describe(
              'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
            ),
            'style?': type({
              'background_color?': type('string')
                .and(/^#[A-Fa-f0-9]{6}$/)
                .describe(
                  'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                ),
              'foreground_color?': type('string')
                .and(/^#[A-Fa-f0-9]{6}$/)
                .describe(
                  'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                ),
            }).describe('Customizes the appearance of the QR code.'),
          }).describe('Customize and place a QR code on the creative at the required position.'),
          'print_speed?': PrintSpeedSchema,
          to: 'unknown',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

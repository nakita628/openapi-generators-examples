import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DateFilterSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
  SendDateSchema,
  MailTypeSchema,
  CampaignIdSchema,
  StatusSchema,
  InputToSchema,
  InputFromSchema,
  PrintSpeedSchema,
  BillingGroupIdSchema,
  AddressPlacementSchema,
  CardIdSchema,
  ExtraServiceSchema,
  ServiceRequestNumberSchema,
  UserProvidedSchema,
  LtrIdSchema,
  LtrUseTypeSchema,
  LtrFileSchema,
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
    validator('param', type({ ltr_id: LtrIdSchema })),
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
    validator('param', type({ ltr_id: LtrIdSchema })),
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
        'campaign_id?': CampaignIdSchema,
        'status?': StatusSchema,
        'color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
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
        'lob-version?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      }),
    ),
    validator('json', LetterEditableSchema),
    validator(
      'form',
      type(
        type(type(InputToSchema).and(InputFromSchema)).and(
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
        ),
      ).and(
        type({
          file: LtrFileSchema,
          'extra_service?': ExtraServiceSchema,
          'cards?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type(CardIdSchema).array()).and(type('0 <= unknown[] <= 1')),
              ),
            )
              .or('null')
              .describe(
                'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
              ),
          ),
          'mail_type?': MailTypeSchema,
          color: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
            ),
          'double_sided?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
            ),
          'address_placement?': AddressPlacementSchema,
          'return_envelope?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
            ),
          'perforated_page?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            )
              .or('null')
              .describe(
                'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
              ),
          ),
          'custom_envelope?': UserProvidedSchema,
          'billing_group_id?': BillingGroupIdSchema,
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
          use_type: LtrUseTypeSchema,
          'service_request_number?': ServiceRequestNumberSchema,
          'fsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
            ),
          'size?': LtrSizeSchema,
          'print_speed?': PrintSpeedSchema,
          to: 'unknown',
          from: 'unknown',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

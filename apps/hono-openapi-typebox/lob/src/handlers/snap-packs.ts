import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DateFilterSchema,
  MetadataSchema,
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
  SnapPackBaseSchema,
  SnapPackUseTypeSchema,
  SnapPackEditableSchema,
  MailpieceErrorResponse,
  SnapPackDeletedResponse,
  AllSnapPacksResponse,
  PostSnapPackResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('param', toStandardSchemaV1(Type.Object({ snap_pack_id: SnapPackIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ snap_pack_id: SnapPackIdSchema }))),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'before/after': Type.Optional(
            Type.Intersect([
              Type.Object({
                before: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  }),
                ),
                after: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  }),
                ),
              }),
              Type.Union([Type.Any(), Type.Any()]),
            ]),
          ),
          include: Type.Optional(Type.Array(Type.String())),
          date_created: Type.Optional(DateFilterSchema),
          metadata: Type.Optional(MetadataSchema),
          send_date: Type.Optional(SendDateSchema),
          mail_type: Type.Optional(MailTypeSchema),
          sort_by: Type.Optional(
            Type.Intersect([
              Type.Object({
                date_created: Type.Optional(
                  Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
                ),
                send_date: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
              }),
              Type.Union([Type.Any(), Type.Any()]),
            ]),
          ),
          campaign_id: Type.Optional(CampaignIdSchema),
          status: Type.Optional(StatusSchema),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          idempotency_key: Type.Optional(
            Type.String({ maxLength: 256, examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.String({ maxLength: 256, examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SnapPackEditableSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Intersect([
          SnapPackBaseSchema,
          InputToSchema,
          InputFromUsSchema,
          Type.Object({
            inside: Type.Union(
              [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
              {
                description:
                  'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
              },
            ),
            outside: Type.Union(
              [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
              {
                description:
                  'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
              },
            ),
            billing_group_id: Type.Optional(BillingGroupIdSchema),
            use_type: SnapPackUseTypeSchema,
            color: Type.Optional(
              Type.Intersect(
                [
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ],
                { default: false },
              ),
            ),
            qr_code: Type.Optional(
              Type.Object(
                {
                  position: Type.Literal('relative', {
                    description:
                      "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
                  }),
                  top: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  right: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  left: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  bottom: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  redirect_url: Type.String({
                    description:
                      'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
                  }),
                  width: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  pages: Type.Optional(
                    Type.String({
                      description:
                        'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                    }),
                  ),
                  logo: Type.Optional(
                    Type.Object(
                      {
                        url: Type.Optional(
                          Type.String({
                            pattern: '^https://[-a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpe?g)$',
                            description:
                              'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                          }),
                        ),
                      },
                      {
                        description:
                          'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                      },
                    ),
                  ),
                  style: Type.Optional(
                    Type.Object(
                      {
                        background_color: Type.Optional(
                          Type.String({
                            pattern: '^#[A-Fa-f0-9]{6}$',
                            description:
                              'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                          }),
                        ),
                        foreground_color: Type.Optional(
                          Type.String({
                            pattern: '^#[A-Fa-f0-9]{6}$',
                            description:
                              'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                          }),
                        ),
                      },
                      { description: 'Customizes the appearance of the QR code.' },
                    ),
                  ),
                },
                {
                  description:
                    'Customize and place a QR code on the creative at the required position.',
                },
              ),
            ),
            print_speed: Type.Optional(PrintSpeedSchema),
            to: Type.Unknown(),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

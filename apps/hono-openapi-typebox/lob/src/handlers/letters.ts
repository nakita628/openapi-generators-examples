import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DateFilterSchema,
  MetadataSchema,
  SendDateSchema,
  MailTypeSchema,
  CampaignIdSchema,
  StatusSchema,
  InputToSchema,
  InputFromSchema,
  PrintSpeedSchema,
  EditableSchema,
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
    validator('param', toStandardSchemaV1(Type.Object({ ltr_id: LtrIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ ltr_id: LtrIdSchema }))),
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
          campaign_id: Type.Optional(CampaignIdSchema),
          status: Type.Optional(StatusSchema),
          color: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          scheduled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
          'lob-version': Type.Optional(
            Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$', examples: ['2024-01-01'] }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LetterEditableSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Intersect([
          InputToSchema,
          InputFromSchema,
          EditableSchema,
          Type.Object({
            file: LtrFileSchema,
            extra_service: Type.Optional(ExtraServiceSchema),
            cards: Type.Optional(
              Type.Union([
                Type.Array(CardIdSchema, {
                  minItems: 0,
                  maxItems: 1,
                  description:
                    'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
                }),
                Type.Null(),
              ]),
            ),
            mail_type: Type.Optional(MailTypeSchema),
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
            double_sided: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'true',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            address_placement: Type.Optional(AddressPlacementSchema),
            return_envelope: Type.Optional(
              Type.Union(
                [
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  Type.String(),
                ],
                {
                  description:
                    'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
                  default: false,
                },
              ),
            ),
            perforated_page: Type.Optional(
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ]),
            ),
            custom_envelope: Type.Optional(UserProvidedSchema),
            billing_group_id: Type.Optional(BillingGroupIdSchema),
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
            use_type: LtrUseTypeSchema,
            service_request_number: Type.Optional(ServiceRequestNumberSchema),
            fsc: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            size: Type.Optional(LtrSizeSchema),
            print_speed: Type.Optional(PrintSpeedSchema),
            to: Type.Unknown(),
            from: Type.Unknown(),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

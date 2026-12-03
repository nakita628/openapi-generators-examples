import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DateFilterSchema,
  MetadataSchema,
  AdrIdSchema,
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
  EditableNoMailtypeSchema,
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
          status: Type.Optional(StatusSchema),
        }),
      ),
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
    validator('json', toStandardSchemaV1(CheckEditableSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Union([
          Type.Intersect([
            Type.Any(),
            Type.Intersect([
              Type.Intersect([
                EditableNoMailtypeSchema,
                Type.Object({
                  mail_type: Type.Optional(
                    Type.Literal('usps_first_class', {
                      description: 'Checks must be sent `usps_first_class`',
                      default: 'usps_first_class',
                    }),
                  ),
                  memo: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 40,
                        description: 'Text to include on the memo line of the check.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  check_number: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                        (value) => Number(value) <= 500000000,
                        () => 'must be <= 500000000',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  message: Type.Optional(
                    Type.String({
                      maxLength: 400,
                      description:
                        'Max of 400 characters to be included at the bottom of the check page.',
                    }),
                  ),
                  use_type: Type.Optional(ChkUseTypeSchema),
                }),
              ]),
              CheckInputToSchema,
              Type.Object({
                from: Type.Union([AdrIdSchema, InlineAddressUsSchema], {
                  description:
                    'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                }),
                bank_account: Type.Intersect([
                  BankIdNoDescriptionSchema,
                  Type.String({ description: 'The id for a verified bank account.' }),
                ]),
                amount: Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                    (value) => Number(value) <= 999999.99,
                    () => 'must be <= 999999.99',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                logo: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ pattern: '^https://[-a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpg)$' }),
                      Type.String({
                        pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpg)$',
                      }),
                    ],
                    {
                      description:
                        'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                    },
                  ),
                ),
                check_bottom: Type.Optional(CheckBottomSchema),
                attachment: Type.Optional(
                  Type.Union(
                    [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
                    {
                      description:
                        'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                    },
                  ),
                ),
                billing_group_id: Type.Optional(BillingGroupIdSchema),
                use_type: ChkUseTypeSchema,
                service_request_number: Type.Optional(ServiceRequestNumberSchema),
                print_speed: Type.Optional(PrintSpeedSchema),
                to: Type.Unknown(),
              }),
            ]),
          ]),
          Type.Intersect([
            Type.Any(),
            Type.Intersect([
              Type.Intersect([
                EditableNoMailtypeSchema,
                Type.Object({
                  mail_type: Type.Optional(
                    Type.Literal('usps_first_class', {
                      description: 'Checks must be sent `usps_first_class`',
                      default: 'usps_first_class',
                    }),
                  ),
                  memo: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 40,
                        description: 'Text to include on the memo line of the check.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  check_number: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                        (value) => Number(value) <= 500000000,
                        () => 'must be <= 500000000',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  message: Type.Optional(
                    Type.String({
                      maxLength: 400,
                      description:
                        'Max of 400 characters to be included at the bottom of the check page.',
                    }),
                  ),
                  use_type: Type.Optional(ChkUseTypeSchema),
                }),
              ]),
              CheckInputToSchema,
              Type.Object({
                from: Type.Union([AdrIdSchema, InlineAddressUsSchema], {
                  description:
                    'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                }),
                bank_account: Type.Intersect([
                  BankIdNoDescriptionSchema,
                  Type.String({ description: 'The id for a verified bank account.' }),
                ]),
                amount: Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                    (value) => Number(value) <= 999999.99,
                    () => 'must be <= 999999.99',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                logo: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ pattern: '^https://[-a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpg)$' }),
                      Type.String({
                        pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpg)$',
                      }),
                    ],
                    {
                      description:
                        'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                    },
                  ),
                ),
                check_bottom: Type.Optional(CheckBottomSchema),
                attachment: Type.Optional(
                  Type.Union(
                    [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
                    {
                      description:
                        'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                    },
                  ),
                ),
                billing_group_id: Type.Optional(BillingGroupIdSchema),
                use_type: ChkUseTypeSchema,
                service_request_number: Type.Optional(ServiceRequestNumberSchema),
                print_speed: Type.Optional(PrintSpeedSchema),
                to: Type.Unknown(),
              }),
            ]),
          ]),
        ]),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ chk_id: ChkIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ chk_id: ChkIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )

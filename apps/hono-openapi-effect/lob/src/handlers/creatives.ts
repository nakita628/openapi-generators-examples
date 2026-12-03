import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BuckslipIdSchema,
  CmpIdSchema,
  CreativeBaseSchema,
  CardIdSchema,
  ExtraServiceSchema,
  CrvIdSchema,
  CrvFrontSchema,
  CrvBackSchema,
  QrCodeCampaignsSchema,
  LetterAddOnTypesSchema,
  UserProvidedSchema,
  CrvFileSchema,
  CrvInsideSchema,
  CrvOutsideSchema,
  CreativeWritableSchema,
  CreativesErrorResponse,
} from '../components'

export const creativesHandler = new Hono()
  .post(
    '/creatives',
    describeRoute({
      operationId: 'creative_create',
      summary: 'Create',
      description: 'Creates a new creative with the provided properties',
      tags: ['Creatives'],
      responses: {
        '200': {
          description: 'Creative created successfully',
          content: { $ref: '#/components/mediaTypes/creative' },
        },
        default: CreativesErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-lang-output': Schema.optionalKey(Schema.Literals(['native', 'match'])),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreativeWritableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = Schema.Struct({
              resource_type: Schema.Literal('postcard').annotate({
                description: 'Mailpiece type for the creative',
              }),
              campaign_id: CmpIdSchema,
              front: CrvFrontSchema,
              back: CrvBackSchema,
              details: Schema.StructWithRest(
                Schema.Struct({
                  mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                    .annotate({
                      description:
                        'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
                    }),
                  size: Schema.Literals(['4x6', '6x9', '6x11'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('4x6')))
                    .annotate({
                      description:
                        'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
                    }),
                  qr_code: Schema.optionalKey(QrCodeCampaignsSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(Schema.makeFilter((input) => ['color'].every((key) => key in input)))
                .annotate({
                  description:
                    'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
                }),
            })
            const M1 = CreativeBaseSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = Schema.StructWithRest(
              Schema.Struct({
                resource_type: Schema.Literal('letter').annotate({
                  description: 'Mailpiece type for the creative',
                }),
                campaign_id: CmpIdSchema,
                details: Schema.Struct({
                  address_placement: Schema.Literals([
                    'top_first_page',
                    'insert_blank_page',
                    'bottom_first_page_center',
                    'bottom_first_page',
                  ])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('top_first_page')))
                    .annotate({
                      description:
                        'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
                    }),
                  add_on_types: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(LetterAddOnTypesSchema).check(
                                Schema.isMinLength(0),
                                Schema.isMaxLength(3),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ).annotate({
                      description:
                        'An array containing the types of add-ons for the Letter Creative.',
                    }),
                  ),
                  buckslips: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(BuckslipIdSchema).check(
                                Schema.isMinLength(0),
                                Schema.isMaxLength(1),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ).annotate({
                      description:
                        'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
                    }),
                  ),
                  cards: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(CardIdSchema).check(
                                Schema.isMinLength(0),
                                Schema.isMaxLength(1),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ).annotate({
                      description:
                        'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
                    }),
                  ),
                  color: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
                    }),
                  custom_envelope: Schema.optionalKey(UserProvidedSchema),
                  double_sided: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                    .annotate({
                      description:
                        'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
                    }),
                  extra_service: Schema.optionalKey(ExtraServiceSchema),
                  mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                    .annotate({
                      description:
                        'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
                    }),
                  qr_code: Schema.optionalKey(QrCodeCampaignsSchema),
                }).annotate({
                  description:
                    'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
                }),
                file: CrvFileSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(Schema.makeFilter((input) => ['from'].every((key) => key in input)))
            const M1 = CreativeBaseSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = Schema.Struct({
              resource_type: Schema.Literal('self_mailer').annotate({
                description: 'Mailpiece type for the creative',
              }),
              campaign_id: CmpIdSchema,
              inside: CrvInsideSchema,
              outside: CrvOutsideSchema,
              details: Schema.StructWithRest(
                Schema.Struct({
                  mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                    .annotate({
                      description:
                        'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
                    }),
                  size: Schema.Literals([
                    '6x18_bifold',
                    '11x9_bifold',
                    '12x9_bifold',
                    '17.75x9_trifold',
                  ])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('6x18_bifold')))
                    .annotate({
                      description:
                        'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
                    }),
                  qr_code: Schema.optionalKey(QrCodeCampaignsSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(Schema.makeFilter((input) => ['color'].every((key) => key in input)))
                .annotate({
                  description:
                    'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
                }),
            })
            const M1 = CreativeBaseSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/creatives/:crv_id',
    describeRoute({
      operationId: 'creative_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing creative. You need only supply the unique creative identifier that was returned upon creative creation.',
      tags: ['Creatives'],
      responses: {
        '200': {
          description: 'Returns a creative object',
          content: { $ref: '#/components/mediaTypes/creative' },
        },
        default: CreativesErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ crv_id: CrvIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/creatives/:crv_id',
    describeRoute({
      operationId: 'creative_update',
      summary: 'Update',
      description:
        'Update the details of an existing creative. You need only supply the unique identifier that was returned upon creative creation.',
      tags: ['Creatives'],
      responses: {
        '200': {
          description: 'Returns a creative object',
          content: { $ref: '#/components/mediaTypes/creative' },
        },
        default: CreativesErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ crv_id: CrvIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CreativeBaseSchema)),
    validator('form', Schema.toStandardSchemaV1(CreativeBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )

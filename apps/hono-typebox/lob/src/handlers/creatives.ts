import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  MailTypeSchema,
  BuckslipIdSchema,
  CmpIdSchema,
  CreativeBaseSchema,
  AddressPlacementSchema,
  CardIdSchema,
  ExtraServiceSchema,
  CrvIdSchema,
  CrvFrontSchema,
  CrvBackSchema,
  QrCodeCampaignsSchema,
  WritableSchema,
  LetterAddOnTypesSchema,
  UserProvidedSchema,
  CrvFileSchema,
  CrvInsideSchema,
  CrvOutsideSchema,
  Writable3Schema,
  CreativeWritableSchema,
} from '../components'

export const creativesHandler = new Hono()
  .post(
    '/creatives',
    tbValidator(
      'header',
      Type.Object({
        'x-lang-output': Type.Optional(Type.Union([Type.Literal('native'), Type.Literal('match')])),
      }),
    ),
    tbValidator('json', CreativeWritableSchema),
    tbValidator(
      'form',
      Type.Union([
        Type.Intersect([
          Type.Object({
            resource_type: Type.Literal('postcard', {
              description: 'Mailpiece type for the creative',
            }),
            campaign_id: CmpIdSchema,
            front: CrvFrontSchema,
            back: CrvBackSchema,
            details: WritableSchema,
          }),
          CreativeBaseSchema,
        ]),
        Type.Intersect([
          Type.Object({
            resource_type: Type.Literal('letter', {
              description: 'Mailpiece type for the creative',
            }),
            campaign_id: CmpIdSchema,
            details: Type.Object(
              {
                address_placement: Type.Optional(AddressPlacementSchema),
                add_on_types: Type.Optional(
                  Type.Union([
                    Type.Array(LetterAddOnTypesSchema, {
                      minItems: 0,
                      maxItems: 3,
                      description:
                        'An array containing the types of add-ons for the Letter Creative.',
                    }),
                    Type.Null(),
                  ]),
                ),
                buckslips: Type.Optional(
                  Type.Union([
                    Type.Array(BuckslipIdSchema, {
                      minItems: 0,
                      maxItems: 1,
                      description:
                        'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
                    }),
                    Type.Null(),
                  ]),
                ),
                cards: Type.Optional(
                  Type.Union([
                    Type.Array(CardIdSchema, {
                      minItems: 0,
                      maxItems: 1,
                      description:
                        'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
                    }),
                    Type.Null(),
                  ]),
                ),
                color: Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                custom_envelope: Type.Optional(UserProvidedSchema),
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
                extra_service: Type.Optional(ExtraServiceSchema),
                mail_type: Type.Optional(MailTypeSchema),
                qr_code: Type.Optional(QrCodeCampaignsSchema),
              },
              {
                description:
                  'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
              },
            ),
            file: CrvFileSchema,
            from: Type.Unknown(),
          }),
          CreativeBaseSchema,
        ]),
        Type.Intersect([
          Type.Object({
            resource_type: Type.Literal('self_mailer', {
              description: 'Mailpiece type for the creative',
            }),
            campaign_id: CmpIdSchema,
            inside: CrvInsideSchema,
            outside: CrvOutsideSchema,
            details: Writable3Schema,
          }),
          CreativeBaseSchema,
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/creatives/:crv_id', tbValidator('param', Type.Object({ crv_id: CrvIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/creatives/:crv_id',
    tbValidator('param', Type.Object({ crv_id: CrvIdSchema })),
    tbValidator('json', CreativeBaseSchema),
    tbValidator('form', CreativeBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )

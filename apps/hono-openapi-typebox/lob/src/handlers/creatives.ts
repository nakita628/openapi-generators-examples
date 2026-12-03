import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  CreativesErrorResponse,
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
      toStandardSchemaV1(
        Type.Object({
          'x-lang-output': Type.Optional(
            Type.Union([Type.Literal('native'), Type.Literal('match')]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeWritableSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ crv_id: CrvIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ crv_id: CrvIdSchema }))),
    validator('json', toStandardSchemaV1(CreativeBaseSchema)),
    validator('form', toStandardSchemaV1(CreativeBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )

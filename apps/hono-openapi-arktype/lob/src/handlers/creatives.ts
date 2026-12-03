import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('header', type({ 'x-lang-output?': "'native' | 'match'" })),
    validator('json', CreativeWritableSchema),
    validator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            type({
              resource_type: type("'postcard'").describe('Mailpiece type for the creative'),
              campaign_id: CmpIdSchema,
              front: CrvFrontSchema,
              back: CrvBackSchema,
              details: WritableSchema,
            }),
          ).and(CreativeBaseSchema),
          type(
            type({
              resource_type: type("'letter'").describe('Mailpiece type for the creative'),
              campaign_id: CmpIdSchema,
              details: type({
                'address_placement?': AddressPlacementSchema,
                'add_on_types?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(type(LetterAddOnTypesSchema).array()).and(type('0 <= unknown[] <= 3')),
                    ),
                  )
                    .or('null')
                    .describe('An array containing the types of add-ons for the Letter Creative.'),
                ),
                'buckslips?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(type(BuckslipIdSchema).array()).and(type('0 <= unknown[] <= 1')),
                    ),
                  )
                    .or('null')
                    .describe(
                      'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
                    ),
                ),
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
                      'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
                    ),
                ),
                color: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
                  ),
                'custom_envelope?': UserProvidedSchema,
                'double_sided?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
                  ),
                'extra_service?': ExtraServiceSchema,
                'mail_type?': MailTypeSchema,
                'qr_code?': QrCodeCampaignsSchema,
              }).describe(
                'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
              ),
              file: CrvFileSchema,
              from: 'unknown',
            }),
          ).and(CreativeBaseSchema),
          type(
            type({
              resource_type: type("'self_mailer'").describe('Mailpiece type for the creative'),
              campaign_id: CmpIdSchema,
              inside: CrvInsideSchema,
              outside: CrvOutsideSchema,
              details: Writable3Schema,
            }),
          ).and(CreativeBaseSchema),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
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
    validator('param', type({ crv_id: CrvIdSchema })),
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
    validator('param', type({ crv_id: CrvIdSchema })),
    validator('json', CreativeBaseSchema),
    validator('form', CreativeBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )

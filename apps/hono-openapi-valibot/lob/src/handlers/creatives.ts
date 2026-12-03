import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('header', v.partial(v.object({ 'x-lang-output': v.picklist(['native', 'match']) }))),
    validator('json', CreativeWritableSchema),
    validator(
      'form',
      v.union([
        v.intersect([
          v.object({
            resource_type: v.pipe(
              v.literal('postcard'),
              v.description('Mailpiece type for the creative'),
            ),
            campaign_id: CmpIdSchema,
            front: CrvFrontSchema,
            back: CrvBackSchema,
            details: WritableSchema,
          }),
          CreativeBaseSchema,
        ]),
        v.intersect([
          v.pipe(
            v.looseObject({
              resource_type: v.pipe(
                v.literal('letter'),
                v.description('Mailpiece type for the creative'),
              ),
              campaign_id: CmpIdSchema,
              details: v.pipe(
                v.object({
                  address_placement: v.optional(AddressPlacementSchema),
                  add_on_types: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(LetterAddOnTypesSchema),
                            v.minLength(0),
                            v.maxLength(3),
                          ),
                        ),
                      ),
                      v.description(
                        'An array containing the types of add-ons for the Letter Creative.',
                      ),
                    ),
                  ),
                  buckslips: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(BuckslipIdSchema),
                            v.minLength(0),
                            v.maxLength(1),
                          ),
                        ),
                      ),
                      v.description(
                        'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
                      ),
                    ),
                  ),
                  cards: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(CardIdSchema),
                            v.minLength(0),
                            v.maxLength(1),
                          ),
                        ),
                      ),
                      v.description(
                        'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
                      ),
                    ),
                  ),
                  color: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
                    ),
                  ),
                  custom_envelope: v.optional(UserProvidedSchema),
                  double_sided: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'true',
                    ),
                    v.description(
                      'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
                    ),
                  ),
                  extra_service: v.optional(ExtraServiceSchema),
                  mail_type: v.optional(MailTypeSchema),
                  qr_code: v.optional(QrCodeCampaignsSchema),
                }),
                v.description(
                  'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
                ),
              ),
              file: CrvFileSchema,
            }),
            v.check((input) => ['from'].every((key) => key in input)),
          ),
          CreativeBaseSchema,
        ]),
        v.intersect([
          v.object({
            resource_type: v.pipe(
              v.literal('self_mailer'),
              v.description('Mailpiece type for the creative'),
            ),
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
    validator('param', v.object({ crv_id: CrvIdSchema })),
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
    validator('param', v.object({ crv_id: CrvIdSchema })),
    validator('json', CreativeBaseSchema),
    validator('form', CreativeBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )

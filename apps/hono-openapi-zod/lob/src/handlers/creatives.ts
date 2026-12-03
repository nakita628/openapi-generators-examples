import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MetadataSchema,
  AdrIdSchema,
  ResourceDescriptionSchema,
  MailTypeSchema,
  TmplIdSchema,
  InlineAddressUsSchema,
  BuckslipIdSchema,
  LocalFilePathSchema,
  CmpIdSchema,
  CreativeBaseSchema,
  AddressPlacementSchema,
  CardIdSchema,
  ExtraServiceSchema,
  CrvIdSchema,
  QrCodeCampaignsSchema,
  WritableSchema,
  LetterAddOnTypesSchema,
  UserProvidedSchema,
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
    validator('header', z.object({ 'x-lang-output': z.enum(['native', 'match']).exactOptional() })),
    validator('json', CreativeWritableSchema),
    validator(
      'form',
      z.union([
        z.intersection(
          z.object({
            resource_type: z
              .literal('postcard')
              .meta({ description: 'Mailpiece type for the creative' }),
            campaign_id: CmpIdSchema,
            front: z
              .union([TmplIdSchema, LocalFilePathSchema])
              .meta({
                description:
                  'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
              }),
            back: z
              .union([TmplIdSchema, LocalFilePathSchema])
              .meta({
                description:
                  'The artwork to use as the back of your postcard creative.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
              }),
            details: WritableSchema,
          }),
          z.object({
            from: z
              .union([AdrIdSchema, InlineAddressUsSchema])
              .meta({
                description:
                  'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
              })
              .exactOptional(),
            description: ResourceDescriptionSchema.exactOptional(),
            metadata: MetadataSchema.exactOptional(),
          }),
        ),
        z.intersection(
          z
            .looseObject({
              resource_type: z
                .literal('letter')
                .meta({ description: 'Mailpiece type for the creative' }),
              campaign_id: CmpIdSchema,
              details: z
                .object({
                  address_placement: AddressPlacementSchema.exactOptional(),
                  add_on_types: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(LetterAddOnTypesSchema).min(0).max(3),
                        )
                        .nullable()
                        .meta({
                          description:
                            'An array containing the types of add-ons for the Letter Creative.',
                        }),
                    )
                    .exactOptional(),
                  buckslips: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(BuckslipIdSchema).min(0).max(1),
                        )
                        .nullable()
                        .meta({
                          description:
                            'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
                        }),
                    )
                    .exactOptional(),
                  cards: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(CardIdSchema).min(0).max(1),
                        )
                        .nullable()
                        .meta({
                          description:
                            'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
                        }),
                    )
                    .exactOptional(),
                  color: z
                    .stringbool()
                    .meta({
                      description:
                        'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
                    }),
                  custom_envelope: UserProvidedSchema.exactOptional(),
                  double_sided: z
                    .stringbool()
                    .default(true)
                    .meta({
                      description:
                        'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
                    })
                    .exactOptional(),
                  extra_service: ExtraServiceSchema.exactOptional(),
                  mail_type: MailTypeSchema.exactOptional(),
                  qr_code: QrCodeCampaignsSchema.exactOptional(),
                })
                .meta({
                  description:
                    'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
                }),
              file: z
                .union([TmplIdSchema, LocalFilePathSchema])
                .meta({
                  description:
                    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
                }),
            })
            .refine((val) => ['from'].every((key) => key in val)),
          z.object({
            from: z
              .union([AdrIdSchema, InlineAddressUsSchema])
              .meta({
                description:
                  'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
              })
              .exactOptional(),
            description: ResourceDescriptionSchema.exactOptional(),
            metadata: MetadataSchema.exactOptional(),
          }),
        ),
        z.intersection(
          z.object({
            resource_type: z
              .literal('self_mailer')
              .meta({ description: 'Mailpiece type for the creative' }),
            campaign_id: CmpIdSchema,
            inside: z
              .union([TmplIdSchema, LocalFilePathSchema])
              .meta({
                description:
                  'The artwork to use as the inside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
              }),
            outside: z
              .union([TmplIdSchema, LocalFilePathSchema])
              .meta({
                description:
                  'The artwork to use as the outside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
              }),
            details: Writable3Schema,
          }),
          z.object({
            from: z
              .union([AdrIdSchema, InlineAddressUsSchema])
              .meta({
                description:
                  'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
              })
              .exactOptional(),
            description: ResourceDescriptionSchema.exactOptional(),
            metadata: MetadataSchema.exactOptional(),
          }),
        ),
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
    validator('param', z.object({ crv_id: CrvIdSchema })),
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
    validator('param', z.object({ crv_id: CrvIdSchema })),
    validator('json', CreativeBaseSchema),
    validator(
      'form',
      z.object({
        from: z
          .union([AdrIdSchema, InlineAddressUsSchema])
          .meta({
            description:
              'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
          })
          .exactOptional(),
        description: ResourceDescriptionSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const whatsappCampaignsHandler = new Hono()
  .get(
    '/whatsappCampaigns',
    sValidator(
      'query',
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: 'Name of the WhatsApp campaign creation',
            examples: ['Test Campaign'],
          }),
        recipients: z
          .object({
            excludedListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [8] }),
              )
              .meta({ description: 'List ids to exclude from the campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [32] }),
              )
              .meta({
                description:
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              })
              .exactOptional(),
            segments: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [23] }),
              )
              .meta({
                description:
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Segment ids and List ids to include/exclude from campaign' }),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          }),
        templateId: z
          .int()
          .meta({
            description: 'Id of the WhatsApp template in **approved** state',
            examples: [19],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/whatsappCampaigns/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/whatsappCampaigns/template',
    sValidator(
      'json',
      z.object({
        bodyText: z
          .string()
          .meta({
            description: 'Body of the template. **Maximum allowed characters are 1024**',
            examples: ['making it look like readable English'],
          }),
        category: z
          .enum(['MARKETING', 'UTILITY'])
          .meta({ description: 'Category of the template', examples: ['MARKETING'] }),
        headerText: z
          .string()
          .meta({
            description:
              'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
            examples: ['Test WhatsApp campaign'],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description: 'Language of the template. For Example :\n**en** for English\n',
            examples: ['en'],
          }),
        mediaUrl: z
          .string()
          .meta({
            description:
              'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
            examples: ['https://attachment.domain.com'],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the template', examples: ['Test template'] }),
        source: z
          .enum(['Automation', 'Conversations'])
          .meta({ description: 'source of the template' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/template-list',
    sValidator(
      'query',
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        source: z.enum(['Automation', 'Conversations']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns/template/approval/:templateId',
    sValidator('param', z.object({ templateId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/:campaignId',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/whatsappCampaigns/:campaignId',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        campaignName: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Test WhatsApp'] })
          .exactOptional(),
        campaignStatus: z
          .enum(['scheduled', 'suspended'])
          .default('scheduled')
          .meta({ description: 'Status of the campaign', examples: ['scheduled'] })
          .exactOptional(),
        recipients: z
          .object({
            excludedListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [8] }),
              )
              .meta({ description: 'List ids to exclude from the campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [32] }),
              )
              .meta({
                description:
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              })
              .exactOptional(),
            segments: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [23] }),
              )
              .meta({
                description:
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
          .exactOptional(),
        rescheduleFor: z
          .string()
          .meta({
            description:
              'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsappCampaigns/:campaignId',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const whatsappCampaignsHandler = new Hono()
  .get(
    '/whatsappCampaigns',
    sValidator(
      'query',
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns',
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the WhatsApp campaign creation'),
        recipients: type({
          'excludedListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List ids to exclude from the campaign'),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            ),
          'segments?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            ),
        }).describe('Segment ids and List ids to include/exclude from campaign'),
        scheduledAt: type('string').describe(
          'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
        ),
        templateId: type('number.integer').describe(
          'Id of the WhatsApp template in **approved** state',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/whatsappCampaigns/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/whatsappCampaigns/template',
    sValidator(
      'json',
      type({
        bodyText: type('string').describe(
          'Body of the template. **Maximum allowed characters are 1024**',
        ),
        category: type("'MARKETING' | 'UTILITY'").describe('Category of the template'),
        'headerText?': type('string').describe(
          'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
        ),
        language: type('string').describe(
          'Language of the template. For Example :\n**en** for English\n',
        ),
        'mediaUrl?': type('string').describe(
          'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
        ),
        name: type('string').describe('Name of the template'),
        'source?': type("'Automation' | 'Conversations'").describe('source of the template'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/template-list',
    sValidator(
      'query',
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'source?': "'Automation' | 'Conversations'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns/template/approval/:templateId',
    sValidator(
      'param',
      type({
        templateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/:campaignId',
    sValidator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/whatsappCampaigns/:campaignId',
    sValidator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'campaignName?': type('string').describe('Name of the campaign'),
        'campaignStatus?': type("'scheduled' | 'suspended'").describe('Status of the campaign'),
        'recipients?': type({
          'excludedListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List ids to exclude from the campaign'),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            ),
          'segments?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            ),
        }).describe('Segment ids and List ids to include/exclude from campaign'),
        'rescheduleFor?': type('string').describe(
          'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsappCampaigns/:campaignId',
    sValidator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

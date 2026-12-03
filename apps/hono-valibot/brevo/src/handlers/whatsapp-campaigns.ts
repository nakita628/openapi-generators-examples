import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const whatsappCampaignsHandler = new Hono()
  .get(
    '/whatsappCampaigns',
    sValidator(
      'query',
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the WhatsApp campaign creation'),
          v.metadata({ examples: ['Test Campaign'] }),
        ),
        recipients: v.pipe(
          v.partial(
            v.object({
              excludedListIds: v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [8] }),
                  ),
                ),
                v.description('List ids to exclude from the campaign'),
              ),
              listIds: v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [32] }),
                  ),
                ),
                v.description(
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
                ),
              ),
              segments: v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [23] }),
                  ),
                ),
                v.description(
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
                ),
              ),
            }),
          ),
          v.description('Segment ids and List ids to include/exclude from campaign'),
        ),
        scheduledAt: v.pipe(
          v.string(),
          v.description(
            'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
          ),
          v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
        ),
        templateId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Id of the WhatsApp template in **approved** state'),
          v.metadata({ examples: [19] }),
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
      v.object({
        bodyText: v.pipe(
          v.string(),
          v.description('Body of the template. **Maximum allowed characters are 1024**'),
          v.metadata({ examples: ['making it look like readable English'] }),
        ),
        category: v.pipe(
          v.picklist(['MARKETING', 'UTILITY']),
          v.description('Category of the template'),
          v.metadata({ examples: ['MARKETING'] }),
        ),
        headerText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
            ),
            v.metadata({ examples: ['Test WhatsApp campaign'] }),
          ),
        ),
        language: v.pipe(
          v.string(),
          v.description('Language of the template. For Example :\n**en** for English\n'),
          v.metadata({ examples: ['en'] }),
        ),
        mediaUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
            ),
            v.metadata({ examples: ['https://attachment.domain.com'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the template'),
          v.metadata({ examples: ['Test template'] }),
        ),
        source: v.optional(
          v.pipe(
            v.picklist(['Automation', 'Conversations']),
            v.description('source of the template'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/template-list',
    sValidator(
      'query',
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        source: v.optional(v.picklist(['Automation', 'Conversations'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns/template/approval/:templateId',
    sValidator(
      'param',
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/:campaignId',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/whatsappCampaigns/:campaignId',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        campaignName: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the campaign'),
            v.metadata({ examples: ['Test WhatsApp'] }),
          ),
        ),
        campaignStatus: v.pipe(
          v.optional(v.picklist(['scheduled', 'suspended']), 'scheduled'),
          v.description('Status of the campaign'),
          v.metadata({ examples: ['scheduled'] }),
        ),
        recipients: v.optional(
          v.pipe(
            v.partial(
              v.object({
                excludedListIds: v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [8] }),
                    ),
                  ),
                  v.description('List ids to exclude from the campaign'),
                ),
                listIds: v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [32] }),
                    ),
                  ),
                  v.description(
                    '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
                  ),
                ),
                segments: v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [23] }),
                    ),
                  ),
                  v.description(
                    '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
                  ),
                ),
              }),
            ),
            v.description('Segment ids and List ids to include/exclude from campaign'),
          ),
        ),
        rescheduleFor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
            ),
            v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsappCampaigns/:campaignId',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

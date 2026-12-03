import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const whatsappCampaignsHandler = new Hono()
  .get(
    '/whatsappCampaigns',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'Name of the WhatsApp campaign creation',
          examples: ['Test Campaign'],
        }),
        recipients: Type.Object(
          {
            excludedListIds: Type.Optional(
              Type.Array(Type.Integer({ examples: [8] }), {
                description: 'List ids to exclude from the campaign',
              }),
            ),
            listIds: Type.Optional(
              Type.Array(Type.Integer({ examples: [32] }), {
                description:
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              }),
            ),
            segments: Type.Optional(
              Type.Array(Type.Integer({ examples: [23] }), {
                description:
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              }),
            ),
          },
          { description: 'Segment ids and List ids to include/exclude from campaign' },
        ),
        scheduledAt: Type.String({
          description:
            'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
          examples: ['2017-06-01T12:30:00+02:00'],
        }),
        templateId: Type.Integer({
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
    tbValidator(
      'json',
      Type.Object({
        bodyText: Type.String({
          description: 'Body of the template. **Maximum allowed characters are 1024**',
          examples: ['making it look like readable English'],
        }),
        category: Type.Union([Type.Literal('MARKETING'), Type.Literal('UTILITY')], {
          description: 'Category of the template',
          examples: ['MARKETING'],
        }),
        headerText: Type.Optional(
          Type.String({
            description:
              'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
            examples: ['Test WhatsApp campaign'],
          }),
        ),
        language: Type.String({
          description: 'Language of the template. For Example :\n**en** for English\n',
          examples: ['en'],
        }),
        mediaUrl: Type.Optional(
          Type.String({
            description:
              'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
            examples: ['https://attachment.domain.com'],
          }),
        ),
        name: Type.String({ description: 'Name of the template', examples: ['Test template'] }),
        source: Type.Optional(
          Type.Union([Type.Literal('Automation'), Type.Literal('Conversations')], {
            description: 'source of the template',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/template-list',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        source: Type.Optional(
          Type.Union([Type.Literal('Automation'), Type.Literal('Conversations')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns/template/approval/:templateId',
    tbValidator(
      'param',
      Type.Object({
        templateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/:campaignId',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/whatsappCampaigns/:campaignId',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        campaignName: Type.Optional(
          Type.String({ description: 'Name of the campaign', examples: ['Test WhatsApp'] }),
        ),
        campaignStatus: Type.Optional(
          Type.Union([Type.Literal('scheduled'), Type.Literal('suspended')], {
            description: 'Status of the campaign',
            examples: ['scheduled'],
            default: 'scheduled',
          }),
        ),
        recipients: Type.Optional(
          Type.Object(
            {
              excludedListIds: Type.Optional(
                Type.Array(Type.Integer({ examples: [8] }), {
                  description: 'List ids to exclude from the campaign',
                }),
              ),
              listIds: Type.Optional(
                Type.Array(Type.Integer({ examples: [32] }), {
                  description:
                    '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
                }),
              ),
              segments: Type.Optional(
                Type.Array(Type.Integer({ examples: [23] }), {
                  description:
                    '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
                }),
              ),
            },
            { description: 'Segment ids and List ids to include/exclude from campaign' },
          ),
        ),
        rescheduleFor: Type.Optional(
          Type.String({
            description:
              'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsappCampaigns/:campaignId',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

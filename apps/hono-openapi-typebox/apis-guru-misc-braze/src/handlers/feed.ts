import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const feedHandler = new Hono()
  .get(
    '/feed/data_series',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a daily series of engagement stats for a card over time.\n\n### Components Used\n- [Card ID](https://www.braze.com/docs/api/identifier_types/)\n- [News Feed List](https://www.braze.com/docs/api/endpoints/export/news_feed/get_news_feed_cards/)\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) point in time - as ISO 8601 extended when unit is "hour" and as ISO 8601 date when unit is "day",\n            "clicks" : (int) ,\n            "impressions" : (int),\n            "unique_clicks" : (int),\n            "unique_impressions" : (int)\n        },\n        ...\n    ]\n}\n```',
      operationId: 'newsFeedCardAnalytics',
      responses: { '200': { description: '' } },
      summary: 'News Feed Card Analytics',
      tags: ['Export', 'News Feed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          card_id: Type.Optional(Type.String({ examples: ['{{card_identifier}}'] })),
          length: Type.Optional(Type.String({ examples: ['14'] })),
          unit: Type.Optional(Type.String({ examples: ['day'] })),
          ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/details',
    describeRoute({
      description:
        'This endpoint allows you to retrieve relevant information on the card, which can be identified by the `card_id`.\n\n### Components Used\n- [Card ID](https://www.braze.com/docs/api/identifier_types/)\n- [News Feed List](https://www.braze.com/docs/api/endpoints/export/news_feed/get_news_feed_cards/)\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) The status of the export, returns \'success\' when completed without errors,\n    "created_at" : (string) Date created as ISO 8601 date,\n    "updated_at" : (string) Date last updated as ISO 8601 date,\n    "name" : (string) Card name,\n    "publish_at" : (string) Date card was published as ISO 8601 date,\n    "end_at" : (string) Date card will stop displaying for users as ISO 8601 date,\n    "tags" : (array) Tag names associated with the card,\n    "title" : (string) Title of the card,\n    "image_url" : (string) Image URL used by this card,\n    "extras" : (dictionary) Dictionary containing key-value pair data attached to this card,\n    "description" : (string) Description text used by this card,\n    "archived": (boolean) whether this Card is archived,\n    "draft": (boolean) whether this Card is a draft,\n}\n```',
      operationId: 'newsFeedCardsDetails',
      responses: { '200': { description: '' } },
      summary: 'News Feed Cards Details',
      tags: ['Export', 'News Feed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ card_id: Type.Optional(Type.String({ examples: ['{{card_identifier}}'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/list',
    describeRoute({
      description:
        'This endpoint allows you to export a list of News Feed cards, each of which will include its name and Card API Identifier. The cards are returned in groups of 100 sorted by time of creation (oldest to newest by default).\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "cards" : [\n        {\n            "id" : (string) Card API Identifier,\n            "type" : (string) type of the card - NewsItem (classic cards), CaptionedImage, Banner or DevPick (cross-promotional cards),\n            "title" : (string) title of the card,\n            "tags" : (array) tag names associated with the card\n        },\n        ...\n    ]\n}\n```',
      operationId: 'newsFeedCardsList',
      responses: { '200': { description: '' } },
      summary: 'News Feed Cards List',
      tags: ['Export', 'News Feed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String({ examples: ['1'] })),
          include_archived: Type.Optional(Type.String({ examples: ['true'] })),
          sort_direction: Type.Optional(Type.String({ examples: ['desc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

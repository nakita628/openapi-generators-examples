import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetCharityCampaignResponseSchema,
  GetCharityCampaignDonationsResponseSchema,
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

export const charityHandler = new Hono()
  .get(
    '/charity/campaigns',
    describeRoute({
      summary: 'Gets information about the broadcaster’s active charity campaign.',
      description:
        'Gets information about the charity campaign that a broadcaster is running. For example, the campaign’s fundraising goal and the current amount of donations.\n\nTo receive events when progress is made towards the campaign’s goal or the broadcaster changes the fundraising goal, subscribe to the [channel.charity\\_campaign.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelcharity%5Fcampaignprogress) subscription type.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:charity** scope.',
      tags: ['Charity'],
      externalDocs: {
        description: 'Get Charity Campaign',
        url: 'https://dev.twitch.tv/docs/api/reference#get-charity-campaign',
      },
      operationId: 'get-charity-campaign',
      responses: {
        '200': {
          description:
            'Successfully retrieved information about the broadcaster’s active charity campaign.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetCharityCampaignResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the broadcaster’s active charity campaign.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/charity/campaigns?broadcaster_id=123456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0nyan9c87zr6t'\n```",
                  value: {
                    data: [
                      {
                        id: '123-abc-456-def',
                        broadcaster_id: '123456',
                        broadcaster_name: 'SunnySideUp',
                        broadcaster_login: 'sunnysideup',
                        charity_name: 'Example name',
                        charity_description: 'Example description',
                        charity_logo: 'https://abc.cloudfront.net/ppgf/1000/100.png',
                        charity_website: 'https://www.example.com',
                        current_amount: { value: 86000, decimal_places: 2, currency: 'USD' },
                        target_amount: { value: 1500000, decimal_places: 2, currency: 'USD' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The _broadcaster\\_id_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:read:charity** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header must match the client ID specified in the access token.',
        },
        '403': { description: '* The broadcaster is not a partner or affiliate.' },
      },
      security: [{ twitch_auth: ['channel:read:charity'] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity/donations',
    describeRoute({
      summary:
        'Gets the list of donations that users have made to the broadcaster’s active charity campaign.',
      description:
        'Gets the list of donations that users have made to the broadcaster’s active charity campaign.\n\nTo receive events as donations occur, subscribe to the [channel.charity\\_campaign.donate](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelcharity%5Fcampaigndonate) subscription type.\n\n__Authorization:__\n\nRequires a user access token that includes the **channel:read:charity** scope.',
      tags: ['Charity'],
      externalDocs: {
        description: 'Get Charity Campaign Donations',
        url: 'https://dev.twitch.tv/docs/api/reference#get-charity-campaign-donations',
      },
      operationId: 'get-charity-campaign-donations',
      responses: {
        '200': {
          description:
            'Successfully retrieved the list of donations that users contributed to the broadcaster’s charity campaign.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetCharityCampaignDonationsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the broadcaster’s active charity campaign.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/charity/donations?broadcaster_id=123456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0nyan9c87zr6t'\n```",
                  value: {
                    data: [
                      {
                        id: 'a1b2c3-aabb-4455-d1e2f3',
                        campaign_id: '123-abc-456-def',
                        user_id: '5678',
                        user_login: 'cool_user',
                        user_name: 'Cool_User',
                        amount: { value: 500, decimal_places: 2, currency: 'USD' },
                      },
                      {
                        id: 'z1y2x3-ccdd-6677-d1e2f3',
                        campaign_id: '123-abc-456-def',
                        user_id: '8765',
                        user_login: 'cool_user2',
                        user_name: 'Cool_User2',
                        amount: { value: 10000, decimal_places: 2, currency: 'USD' },
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7Ik9mZnNldCI6NX19' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The _broadcaster\\_id_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:read:charity** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header must match the client ID specified in the access token.',
        },
        '403': { description: '* The broadcaster is not a partner or affiliate.' },
      },
      security: [{ twitch_auth: ['channel:read:charity'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          first: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

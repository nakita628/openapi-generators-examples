import { Elysia, t } from 'elysia'
import {
  AdAccountsCountrySchema,
  BookClosedSchema,
  CountrySchema,
  DeliveryMetricsResponseItemsItemsSchema,
  PinterestLibErrorSchema,
  SingleInterestTargetingOptionSchema,
  TargetingOptionSchema,
} from '../../components/schemas'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .model({
    AdAccountsCountry: AdAccountsCountrySchema,
    BookClosed: BookClosedSchema,
    Country: CountrySchema,
    DeliveryMetricsResponseItemsItems: DeliveryMetricsResponseItemsItemsSchema,
    PinterestLibError: PinterestLibErrorSchema,
    SingleInterestTargetingOption: SingleInterestTargetingOptionSchema,
    TargetingOption: TargetingOptionSchema,
  })
  .get('/resources/ad_account_countries', () => { throw new Error('Not implemented') }, {
    response: {
      200: ResourcesModel.adAccountCountriesGetResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['resources'],
      summary: 'Get ad accounts countries',
      description: 'Get Ad Accounts countries',
      operationId: 'ad_account_countries/get',
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
    },
  })
  .get('/resources/delivery_metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.deliveryMetricsGetQuery,
    response: {
      200: ResourcesModel.deliveryMetricsGetResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['resources'],
      summary: "Get available metrics' definitions",
      description:
        'Get the definitions for ads and organic metrics available across both synchronous and asynchronous report endpoints.\nThe `display_name` attribute will match how the metric is named in our native tools like Ads Manager.\nSee [Organic Analytics](/docs/api-features/analytics-overview/) and [Ads Analytics](/docs/api-features/ads-reporting/) for more information.',
      operationId: 'delivery_metrics/get',
      security: [
        { pinterest_oauth2: ['ads:read', 'pins:read', 'user_accounts:read'] },
        { client_credentials: ['ads:read', 'pins:read', 'user_accounts:read'] },
      ],
    },
  })
  .get('/resources/lead_form_questions', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['resources'],
      summary: 'Get lead form questions',
      description:
        'Get a list of all lead form question type names. Some questions might not be used.\n\n**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
      operationId: 'lead_form_questions/get',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
  .get('/resources/metrics_ready_state', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.metricsReadyStateGetQuery,
    response: {
      200: 'BookClosed',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['resources'],
      summary: 'Get metrics ready state',
      description:
        'Learn whether conversion or non-conversion metrics are finalized and ready to query.',
      operationId: 'metrics_ready_state/get',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
  .get('/resources/targeting/interests/:interest_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.interestTargetingOptionsGetParams,
    response: {
      200: 'SingleInterestTargetingOption',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['resources'],
      summary: 'Get interest details',
      description:
        'Get details of a specific interest given interest ID.\n\nClick [here](https://docs.google.com/spreadsheets/d/1HxL-0Z3p2fgxis9YBP2HWC3tvPrs1hAuHDRtH-NJTIM/edit#gid=118370875) for a spreadsheet listing interests and their IDs.',
      operationId: 'interest_targeting_options/get',
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
    },
  })
  .get('/resources/targeting/:targeting_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.targetingOptionsGetParams,
    query: ResourcesModel.targetingOptionsGetQuery,
    response: {
      200: ResourcesModel.targetingOptionsGetResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['resources'],
      summary: 'Get targeting options',
      description:
        '    You can use targeting values in ads placement to define your intended audience.\n\n    Targeting metrics are organized around targeting specifications.\n\n    For more information on ads targeting, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting).\n\n    **Sample return:**\n\n    ```\n    [{"36313": "Australia: Moreton Bay - North", "124735": "Canada: North Battleford", "36109": "Australia: Murray", "36108": "Australia: Mid North Coast", "36101": "Australia: Capital Region", "811": "U.S.: Reno", "36103": "Australia: Central West", "36102": "Australia: Central Coast", "36105": "Australia: Far West and Orana", "36104": "Australia: Coffs Harbour - Grafton", "36107": "Australia: Illawarra", "36106": "Australia: Hunter Valley Exc Newcastle", "554017": "New Zealand: Wanganui", "554016": "New Zealand: Marlborough", "554015": "New Zealand: Gisborne", "554014": "New Zealand: Tararua", "554013": "New Zealand: Invercargill", "GR": "Greece", "554011": "New Zealand: Whangarei", "554010": "New Zealand: Far North", "717": "U.S.: Quincy-Hannibal-Keokuk", "716": "U.S.: Baton Rouge",...}]\n    ```',
      operationId: 'targeting_options/get',
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
    },
  })

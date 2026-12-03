import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ReportSchema } from '../components'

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

export const trafficReportHandler = new Hono().get(
  '/traffic_report',
  describeRoute({
    description:
      "This method returns a report that details the user traffic received by a seller's listings. A traffic report gives sellers the ability to review how often their listings appeared on eBay, how many times their listings are viewed, and how many purchases were made. The report also returns the report's start and end dates, and the date the information was last updated. When using this call: Be sure to URL-encode the values you pass in query parameters, as described in URI parameters. See the request samples below for details. You can only specify a single metric in the sort parameter and the specified metric must be listed in the metric parameter of your request. Parameter names are case sensitive, but metric names are not. For example, the following are correct: sort=LISTING_IMPRESSION_TOTAL sort=lisitng_impression_total metric=lisitng_impression_total However, these are incorrect: SORT=LISTING_IMPRESSION_TOTAL SORT=lisitng_impression_total Metric=lisitng_impression_total For more information, see Traffic report details.",
    operationId: 'getTrafficReport',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
        description: 'Success',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '50001': {
              category: 'REQUEST',
              description: 'Invalid dimension specified. For help, see the documentation.',
              domain: 'API_ANALYTICS',
            },
            '50002': {
              category: 'REQUEST',
              description:
                'Invalid metric {metricName} specified. For help, see the documentation.',
              domain: 'API_ANALYTICS',
            },
            '50003': {
              category: 'REQUEST',
              description: 'Invalid date range. End date must be before or equal to start date.',
              domain: 'API_ANALYTICS',
            },
            '50004': {
              category: 'REQUEST',
              description: 'Invalid date range. Start date must be before or equal to end date.',
              domain: 'API_ANALYTICS',
            },
            '50005': {
              category: 'REQUEST',
              description:
                'No filter is specified, which is required. For help, see the documentation.',
              domain: 'API_ANALYTICS',
            },
            '50008': {
              category: 'REQUEST',
              description:
                'The call requires at least one metric. For help, see the documentation.',
              domain: 'API_ANALYTICS',
            },
            '50009': {
              category: 'REQUEST',
              description:
                'The call requires at least one URI query parameter. For help, see the documentation.',
              domain: 'API_ANALYTICS',
            },
            '50013': {
              category: 'REQUEST',
              description: 'Invalid date range format - Start Date. The format is yyyyMMdd.',
              domain: 'API_ANALYTICS',
            },
            '50014': {
              category: 'REQUEST',
              description: 'Invalid date range format - End Date. The format is yyyyMMdd.',
              domain: 'API_ANALYTICS',
            },
            '50018': {
              category: 'REQUEST',
              description: 'Neither the start date nor the end date can be in the future.',
              domain: 'API_ANALYTICS',
            },
            '50021': {
              category: 'REQUEST',
              description: 'Invalid filter field {filterField} specified.',
              domain: 'API_ANALYTICS',
            },
            '50022': {
              category: 'REQUEST',
              description: 'Specify at least one marketplace ID.',
              domain: 'API_ANALYTICS',
            },
            '50023': {
              category: 'REQUEST',
              description:
                'The marketplace ID {marketplaceId} is not supported by this call. For help, see the documentation.',
              domain: 'API_ANALYTICS',
            },
            '50024': {
              category: 'REQUEST',
              description: 'The marketplace ID {marketplaceId} is not valid.',
              domain: 'API_ANALYTICS',
            },
            '50025': {
              category: 'REQUEST',
              description:
                'The start date is too far in the past. The start date must be less than or equal to {maxStartDateInThePast}.',
              domain: 'API_ANALYTICS',
            },
            '50026': {
              category: 'REQUEST',
              description:
                'The date range is too long. The date range must be less than or equal to {maxDateWindow}.',
              domain: 'API_ANALYTICS',
            },
            '50027': {
              category: 'REQUEST',
              description: "The 'listing_id' value is empty.",
              domain: 'API_ANALYTICS',
            },
            '50028': {
              category: 'REQUEST',
              description:
                'The maximum number of listing IDs has been exceeded. The maximum number of listing IDs is {maxListingIdsNumber}.',
              domain: 'API_ANALYTICS',
            },
            '50029': {
              category: 'REQUEST',
              description: 'Invalid listing ID {listingId}.',
              domain: 'API_ANALYTICS',
            },
            '50030': {
              category: 'REQUEST',
              description: 'Data for the listing ID {listingId} could not be found.',
              domain: 'API_ANALYTICS',
            },
            '50031': {
              category: 'REQUEST',
              description: 'Date range is required.',
              domain: 'API_ANALYTICS',
            },
            '50033': {
              category: 'REQUEST',
              description: 'Invalid date range filter format {invalidDateRangeFilter}.',
              domain: 'API_ANALYTICS',
            },
            '50034': {
              category: 'REQUEST',
              description: 'Invalid listing ids filter format {invalidListingIdsFilter}.',
              domain: 'API_ANALYTICS',
            },
            '50035': {
              category: 'REQUEST',
              description: 'Requested sort field is not part of the list of metrics requested.',
              domain: 'API_ANALYTICS',
            },
            '50600': {
              category: 'REQUEST',
              description:
                'Data for the listing Ids {delayedListingIds} is not yet updated to {endDate}',
              domain: 'API_ANALYTICS',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '50032': {
              category: 'APPLICATION',
              description:
                'We are unable to process data for accounts, like this one, which have listed in more than a few thousand leaf categories in the past couple years.',
              domain: 'API_ANALYTICS',
            },
            '50050': {
              category: 'APPLICATION',
              description:
                'We are doing some maintenance and cannot show all your information right now. We are still tracking everything, and you will see your updated stats soon.',
              domain: 'API_ANALYTICS',
            },
            '50500': {
              category: 'APPLICATION',
              description:
                'Internal server error. Wait a few minutes and try the call again. If error persists contact the eBay Developer Program.',
              domain: 'API_ANALYTICS',
            },
          },
        },
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
    tags: ['traffic_report'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        dimension: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        metric: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

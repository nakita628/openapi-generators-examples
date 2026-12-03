import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IotEventsInputIdentifierSchema, IotSiteWiseInputIdentifierSchema } from '../components'

export const inputRoutingsHandler = new Hono().post(
  '/input-routings',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      inputIdentifier: type({
        'iotEventsInputIdentifier?': type(IotEventsInputIdentifierSchema).and(
          type('unknown').describe(' The identifier of the input routed to AWS IoT Events. '),
        ),
        'iotSiteWiseInputIdentifier?': type(IotSiteWiseInputIdentifierSchema).and(
          type('unknown').describe(' The identifer of the input routed from AWS IoT SiteWise. '),
        ),
      }).describe(' The identifer of the input. '),
      'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
        ' The maximum number of results to be returned per request. ',
      ),
      'nextToken?': type('string').describe(
        ' The token that you can use to return the next set of results. ',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

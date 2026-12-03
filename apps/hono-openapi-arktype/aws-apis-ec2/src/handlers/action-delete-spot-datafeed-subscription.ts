import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionDeleteSpotDatafeedSubscriptionHandler = new Hono()
  .get(
    '/#Action=DeleteSpotDatafeedSubscription',
    describeRoute({
      operationId: 'GET_DeleteSpotDatafeedSubscription',
      description: 'Deletes the data feed for Spot Instances.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteSpotDatafeedSubscription'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteSpotDatafeedSubscription',
    describeRoute({
      operationId: 'POST_DeleteSpotDatafeedSubscription',
      description: 'Deletes the data feed for Spot Instances.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({ Action: "'DeleteSpotDatafeedSubscription'", Version: "'2016-11-15'" }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )

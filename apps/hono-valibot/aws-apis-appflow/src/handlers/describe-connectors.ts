import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ConnectorTypeSchema } from '../components'

export const describeConnectorsHandler = new Hono().post(
  '/describe-connectors',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        connectorTypes: v.pipe(
          v.pipe(v.array(ConnectorTypeSchema), v.minLength(0), v.maxLength(100)),
          v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description(
            'The maximum number of items that should be returned in the result set. The default is 20.',
          ),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048)),
          v.description(' The pagination token for the next page of data. '),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

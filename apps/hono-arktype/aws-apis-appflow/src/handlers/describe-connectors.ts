import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConnectorTypeSchema } from '../components'

export const describeConnectorsHandler = new Hono().post(
  '/describe-connectors',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'connectorTypes?': type(type(ConnectorTypeSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of items that should be returned in the result set. The default is 20.',
      ),
      'nextToken?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(' The pagination token for the next page of data. '),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

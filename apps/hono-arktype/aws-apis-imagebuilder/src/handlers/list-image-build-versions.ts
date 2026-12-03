import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const listImageBuildVersionsHandler = new Hono().post(
  '/ListImageBuildVersions',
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
      imageVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
        ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

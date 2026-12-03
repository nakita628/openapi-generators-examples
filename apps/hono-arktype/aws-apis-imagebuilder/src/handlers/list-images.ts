import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const listImagesHandler = new Hono().post(
  '/ListImages',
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
      'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
        'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
      ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      'byName?': type('boolean').describe('Requests a list of images with a specific recipe name.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      'includeDeprecated?': type('boolean').describe(
        'Includes deprecated images in the response list.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

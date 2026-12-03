import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const licensesHandler = new Hono().get(
  '/licenses/',
  describeRoute({
    description:
      "A paginated list of licenses. The returned licenses are sorted by their name.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of 10 licenses. Each resource in the array is a separate license object and contains the full representation of the license, meaning additional requests to a license's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include licenses that match your filters by utilizing the `filter` query parameter, e.g. [https://api.osf.io/v2/licenses/?filter[name]=apache](https://api.osf.io/v2/licenses/?filter[name]=apache).\n\nLicenses may be filtered by their `id`, and `name`.",
    operationId: 'license_list',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              type(
                type({
                  'attributes?': type({
                    'name?': type('string').describe('Name of the license.'),
                    'required_fields?': type(
                      type('string').describe('Individual fields required by this license.'),
                    )
                      .array()
                      .describe(
                        'Fields required for this license (provided to help front-end validators). Maps to properties on the NodeLicense model.',
                      ),
                    'text?': type('string').describe('Full text of the license.'),
                  }).describe('The properties of the license.'),
                  'id?': type('string').describe('The identifier of the license.'),
                  'links?': type({
                    'self?': type('string.url').describe(
                      'A link to the detail page for the license.',
                    ),
                  }).describe('URLs to alternative representations of the license.'),
                  'type?': type('string').describe(
                    'The type identifier of the license (`license`).',
                  ),
                }),
              ).array(),
            ),
          },
          'application/json': {
            examples: {
              response: {
                value: {
                  data: [
                    {
                      attributes: {
                        name: 'BSD 2-Clause "Simplified" License',
                        required_fields: ['year', 'copyrightHolders'],
                        text: 'Copyright (c) {{year}}, {{copyrightHolders}}\nAll rights reserved.\n\nThe full descriptive text of the License.\n',
                      },
                      id: '563c1cf88c5e4a3877f9e968',
                      links: { self: 'https://api.osf.io/v2/licenses/563c1cf88c5e4a3877f9e968/' },
                      type: 'licenses',
                    },
                  ],
                  links: {
                    first: '',
                    last: 'https://api.osf.io/v2/licenses/?page=2',
                    meta: { per_page: 10, total: 16 },
                    next: 'https://api.osf.io/v2/licenses/?page=2',
                    prev: '',
                  },
                },
              },
            },
          },
        },
        description: 'OK',
      },
    },
    summary: 'List all licenses',
    tags: ['Licenses'],
  }),
  (c) => { throw new Error('Not implemented') },
)

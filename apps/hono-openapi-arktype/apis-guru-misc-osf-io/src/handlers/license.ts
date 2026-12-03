import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const licenseHandler = new Hono().get(
  '/license/:license_id/',
  describeRoute({
    description:
      'Retrieves the details of a license.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested license, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    operationId: 'licenses_read',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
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
                'type?': type('string').describe('The type identifier of the license (`license`).'),
              }),
            ),
          },
          'application/json': {
            examples: {
              response: {
                value: {
                  data: {
                    attributes: {
                      name: 'BSD 2-Clause "Simplified" License',
                      required_fields: ['year', 'copyrightHolders'],
                      text: 'Copyright (c) {{year}}, {{copyrightHolders}}\nAll rights reserved.\n\nThe full descriptive text of the License\n',
                    },
                    id: '563c1cf88c5e4a3877f9e968',
                    links: { self: 'https://api.osf.io/v2/licenses/563c1cf88c5e4a3877f9e968/' },
                    type: 'licenses',
                  },
                },
              },
            },
          },
        },
        description: 'OK',
      },
    },
    summary: 'Retrieve a license',
    tags: ['Licenses'],
  }),
  validator('param', type({ license_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  attributes: v.pipe(
                    v.partial(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Name of the license.'),
                          v.metadata({ readOnly: true }),
                        ),
                        required_fields: v.pipe(
                          v.array(
                            v.pipe(
                              v.string(),
                              v.description('Individual fields required by this license.'),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          v.description(
                            'Fields required for this license (provided to help front-end validators). Maps to properties on the NodeLicense model.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        text: v.pipe(
                          v.string(),
                          v.description('Full text of the license.'),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                    ),
                    v.description('The properties of the license.'),
                    v.metadata({ readOnly: true }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The identifier of the license.'),
                    v.metadata({ readOnly: true }),
                  ),
                  links: v.pipe(
                    v.partial(
                      v.object({
                        self: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description('A link to the detail page for the license.'),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                    ),
                    v.description('URLs to alternative representations of the license.'),
                    v.metadata({ readOnly: true }),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('The type identifier of the license (`license`).'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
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
  validator('param', v.object({ license_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

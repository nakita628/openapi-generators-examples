import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const phoneHandler = new Hono().post(
  '/phone/enrich',
  describeRoute({
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Phone Enrichment Search*\n\nPerform a search:\n\n1. Add your key and key secret to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPICallerID\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Phone":"(123) 456-7890"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have a phone number.\n\n+ <code>Phone</code> = null (optional, string) ... Phone number (formats: ###-###-####, (###) ###-####).',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  person: {
                    address: {
                      city: 'city',
                      state: 'state',
                      street: 'street',
                      unit: 'unit',
                      zip: 'zip',
                    },
                    age: 'age',
                    email: 'email',
                    name: { firstName: 'fistname', lastName: 'lastname', middleName: 'm' },
                  },
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Search',
    tags: [],
  }),
  validator(
    'header',
    z.object({
      'galaxy-ap-name': z.string().exactOptional(),
      'galaxy-ap-password': z.string().exactOptional(),
      'galaxy-search-type': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({ Phone: z.string().exactOptional() }).meta({ examples: [{ Phone: '' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)

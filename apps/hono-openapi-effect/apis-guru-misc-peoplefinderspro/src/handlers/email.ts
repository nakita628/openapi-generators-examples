import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const emailHandler = new Hono().post(
  '/email/enrich',
  describeRoute({
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Email Enrichment Search*\n\nPerform a search:\n\n1. Add your Access Profile username and password to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPIEmailID\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Email":"johnsmith@somedomain"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have an email.\n\n+ <code>Email</code> = null (optional, string) ... E-mail address.',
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
                    name: { firstName: 'John', lastName: 'Smith', middleName: 'A' },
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'galaxy-ap-name': Schema.optionalKey(Schema.String),
        'galaxy-ap-password': Schema.optionalKey(Schema.String),
        'galaxy-search-type': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ Email: Schema.optionalKey(Schema.String) }).annotate({
        jsonSchemaExamples: [{ Email: '' }],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const identityHandler = new Hono().post(
  '/identity/verify_id',
  describeRoute({
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for the Identity Verification Search*\n\nPerform a search:\n\n1. Add your key and key secret to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPIIDVerification\n\n2.  Add search criteria to your request. At least two are required: SSN, Name, Phone, Address or Email.\n    ~~~html\n            {\n                "FirstName": "John",\n                "MiddleName": "T",\n                "LastName": "Lawrence",\n                "Dob":"",\n                "Age": 0,\n                "Address": {\n                    "addressLine1":"123 Q Street, Unit 102",\n                    "addressLine2":"Sacramento, CA"\n                },\n                "PhoneNumber":"",\n                "Email":""\n            }\n    ~~~\n\n3.  Submit your search\n\nA complete list of JSON request properties follows.\n\n+ <code>FirstName</code>= null (optional, string) ... First name.\n\n+ <code>MiddleName</code> = null (optional, string) ... Middle name or middle initial.\n\n+ <code>LastName</code> = null (optional, string) ... Last name.\n\n+ <code>Dob</code> = null (optional, string) ... Date of birth (format: MM/DD/YYYY).\n\n+ <code>Age</code> = null (optional, int) ... Age.\n\n+ <code>Addresses</code> = null (optional, Addresses[]) ... List of addresses.\n    + <code>Members</code>\n        + <code>AddressLine1</code> = null (optional, string) ... House number, street name and Unit number (i.e. 123 Q Street, Unit 102) or PO Box (i.e. 1821 Q Street).\n        + <code>AddressLine2</code> = null (optional, string) ... State or City and State or Zip (i.e. Sacramento, CA).\n\n+ <code>Phone</code> = null (optional, string) ... Phone number (formats: ###-###-####, (###) ###-####).\n\n+ <code>Email</code> = null (optional, string) ... E-mail address.',
    operationId: 'Search',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  identityVerified: true,
                  verifiedPeople: [
                    {
                      addresses: [{ matchTypeCode: 'Match', value: 'address' }],
                      age: { matchTypeCode: 'NA', value: 'age' },
                      dob: {
                        day: { matchTypeCode: 'NA', value: 'day' },
                        month: { matchTypeCode: 'NA', value: 'month' },
                        year: { matchTypeCode: 'NA', value: 'year' },
                      },
                      emails: [{ matchTypeCode: 'NA', value: 'email' }],
                      firstName: { matchTypeCode: 'Match', value: 'firstname' },
                      identityScore: 100,
                      lastName: { matchTypeCode: 'Match', value: 'lastname' },
                      middleName: { matchTypeCode: 'Match', value: 'middlename' },
                      phones: [{ matchTypeCode: 'NA', value: 'phone' }],
                    },
                  ],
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
    z
      .object({
        Address: z
          .object({
            addressLine1: z.string().exactOptional(),
            addressLine2: z.string().exactOptional(),
          })
          .exactOptional(),
        Age: z.number().exactOptional(),
        Dob: z.string().exactOptional(),
        Email: z.string().exactOptional(),
        FirstName: z.string().exactOptional(),
        LastName: z.string().exactOptional(),
        MiddleName: z.string().exactOptional(),
        PhoneNumber: z.string().exactOptional(),
      })
      .meta({
        examples: [
          {
            Address: { addressLine1: '', addressLine2: '' },
            Age: 0,
            Dob: '',
            Email: '',
            FirstName: '',
            LastName: '',
            MiddleName: '',
            PhoneNumber: '',
          },
        ],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)

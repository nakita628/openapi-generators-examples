import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    toStandardSchemaV1(
      Type.Object({
        'galaxy-ap-name': Type.Optional(Type.String()),
        'galaxy-ap-password': Type.Optional(Type.String()),
        'galaxy-search-type': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          Address: Type.Optional(
            Type.Object({
              addressLine1: Type.Optional(Type.String()),
              addressLine2: Type.Optional(Type.String()),
            }),
          ),
          Age: Type.Optional(Type.Number()),
          Dob: Type.Optional(Type.String()),
          Email: Type.Optional(Type.String()),
          FirstName: Type.Optional(Type.String()),
          LastName: Type.Optional(Type.String()),
          MiddleName: Type.Optional(Type.String()),
          PhoneNumber: Type.Optional(Type.String()),
        },
        {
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
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

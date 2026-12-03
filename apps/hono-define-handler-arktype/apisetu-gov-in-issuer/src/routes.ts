import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PullDocRequestSchema = type({
  DocDetails: type({
    DOB: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe(
        'Date of birth of the DigiLocker user accessing the document/certificate as in Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      ),
    DigiLockerId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('A unique 36 character DigiLocker Id of the user account.'),
    FullName: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe(
        'Name of the DigiLocker user accessing the document/certificate as in Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      ),
    UID: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe(
        'Aadhaar number of the DigiLocker user accessing the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      ),
    URI: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('URI identifies the document uniquely.'),
  }),
  format: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details.',
    ),
  orgId: type('string').describe(
    'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
  ),
  ts: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'A timestamp value. This will be used to decode the keyHash element described below.',
    ),
  txn: type('string').describe('Transaction id.'),
  ver: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('API version.'),
})

export type PullDocRequest = typeof PullDocRequestSchema.infer

export const PullDocResponseSchema = type({
  DocDetails: type({
    DataContent: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe(
        'Enclose the Base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
      ),
    DocContent: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe(
        'Enclose the Base64 byte encoded contents of PDF file in this element. The DocContent element should be sent only if the format attribute in the original request is sent as “pdf” or “both” or is absent.',
      ),
  }).describe('Issuer can add meta content specific to document here.'),
  ResponseStatus: type({
    Status: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('1 for success, 0 for error.'),
    ts: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('A timestamp value as sent in the request.'),
    txn: type('string').describe('Transaction id value as sent in the request.'),
  }),
})

export type PullDocResponse = typeof PullDocResponseSchema.infer

export const PullURIRequestSchema = type({
  DocDetails: type({
    DOB: type('string').describe(
      'Date of birth of the DigiLocker user searching for the document/certificate as on Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    ),
    DigiLockerId: type('string').describe(
      'A unique 36 character DigiLocker Id of the user account.',
    ),
    DocType: type('string').describe(
      'Digital Locker will pass the document type being searched in this parameter.',
    ),
    FullName: type('string').describe(
      'Name of the DigiLocker user searching for the document/certificate as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    ),
    Photo: type('string').describe(
      'The base 64 encoded contents of JPEG photograph as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    ),
    UDF1: type('string').describe(
      'User defined search parameters to search a unique document/certificate. The <UDF> may be <RollNo> for CBSE, <RegistrationNo> for Transportation Dept. and <PAN> for Income Tax Dept. The search parameters for the API will be configured in the issuer portal of Digital Locker while configuring this API.',
    ),
    UDF2: 'string',
    UDF3: 'string',
    UDFn: 'string',
    UID: type('string').describe(
      'Aadhaar number of the DigiLocker user searching for the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    ),
  }),
  format: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Indicates the desired format of the certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format.\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details',
    ),
  orgId: type('string').describe(
    'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
  ),
  ts: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'A timestamp value. This will be used to decode the keyHash element described below.',
    ),
  txn: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Transaction id.'),
  ver: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('API version.'),
})

export type PullURIRequest = typeof PullURIRequestSchema.infer

export const PullURIResponseSchema = type({
  DocDetails: type({
    DOB: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The date of birth if sent in the original request.'),
    DataContent: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe(
        'Enclose the base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
      ),
    DigiLockerId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('A unique 36 character DigiLocker Id as sent in the original request.'),
    DocContent: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('Enclose the Base64 byte encoded contents of PDF file in this element.'),
    DocType: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The document type sent in the original request.'),
    FullName: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The full name if sent in the original request.'),
    UDF1: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('Search parameters sent in the original request.'),
    UDF2: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('Search parameters sent in the original request.'),
    UID: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The Aadhaar number if sent in the original request.'),
    URI: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('URI corresponding to the search criteria that identifies the document uniquely.'),
  }).describe('Issuer can add meta content specific to document here.'),
  ResponseStatus: type({
    Status: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('1 for success, 0 for error and 9 for pending.'),
    ts: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('A timestamp value as sent in the request.'),
    txn: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('Transaction id value as sent in the request.'),
  }),
})

export type PullURIResponse = typeof PullURIResponseSchema.infer

export const postYourPullDOCRequestAPIPathHandler = defineHandler({
  header: {
    '~standard': type({ 'content-type?': 'string', 'x-digilocker-hmac?': 'string' })['~standard'],
  },
})

export const postYourPullURIRequestAPIPathHandler = defineHandler({
  header: {
    '~standard': type({ 'content-type?': 'string', 'x-digilocker-hmac?': 'string' })['~standard'],
  },
})

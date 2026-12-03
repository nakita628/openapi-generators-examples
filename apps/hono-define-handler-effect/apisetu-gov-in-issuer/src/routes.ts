import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const PullDocRequestSchema = Schema.Struct({
  DocDetails: Schema.Struct({
    DOB: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Date of birth of the DigiLocker user accessing the document/certificate as in Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      jsonSchemaExamples: ['31-12-1990'],
    }),
    DigiLockerId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'A unique 36 character DigiLocker Id of the user account.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426655440000'],
    }),
    FullName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Name of the DigiLocker user accessing the document/certificate as in Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      jsonSchemaExamples: ['Sunil Kumar'],
    }),
    UID: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Aadhaar number of the DigiLocker user accessing the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      jsonSchemaExamples: [123456789012],
    }),
    URI: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'URI identifies the document uniquely.',
      jsonSchemaExamples: ['in.gov.kerala.edistrict-INCER-123456'],
    }),
  }),
  format: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details.',
  }),
  orgId: Schema.String.annotate({
    description:
      'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
  }),
  ts: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'A timestamp value. This will be used to decode the keyHash element described below.',
  }),
  txn: Schema.String.annotate({ description: 'Transaction id.' }),
  ver: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'API version.' }),
})

export type PullDocRequest = Schema.Schema.Type<typeof PullDocRequestSchema>

export const PullDocResponseSchema = Schema.Struct({
  DocDetails: Schema.Struct({
    DataContent: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Enclose the Base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
    }),
    DocContent: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Enclose the Base64 byte encoded contents of PDF file in this element. The DocContent element should be sent only if the format attribute in the original request is sent as “pdf” or “both” or is absent.',
    }),
  }).annotate({ description: 'Issuer can add meta content specific to document here.' }),
  ResponseStatus: Schema.Struct({
    Status: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: '1 for success, 0 for error.' }),
    ts: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'A timestamp value as sent in the request.' }),
    txn: Schema.String.annotate({ description: 'Transaction id value as sent in the request.' }),
  }),
})

export type PullDocResponse = Schema.Schema.Type<typeof PullDocResponseSchema>

export const PullURIRequestSchema = Schema.Struct({
  DocDetails: Schema.Struct({
    DOB: Schema.String.annotate({
      description:
        'Date of birth of the DigiLocker user searching for the document/certificate as on Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      jsonSchemaExamples: ['09-08-1989'],
    }),
    DigiLockerId: Schema.String.annotate({
      description: 'A unique 36 character DigiLocker Id of the user account.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426655440000'],
    }),
    DocType: Schema.String.annotate({
      description: 'Digital Locker will pass the document type being searched in this parameter.',
      jsonSchemaExamples: ['Pdf'],
    }),
    FullName: Schema.String.annotate({
      description:
        'Name of the DigiLocker user searching for the document/certificate as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      jsonSchemaExamples: ['Sunil'],
    }),
    Photo: Schema.String.annotate({
      description:
        'The base 64 encoded contents of JPEG photograph as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    }),
    UDF1: Schema.String.annotate({
      description:
        'User defined search parameters to search a unique document/certificate. The <UDF> may be <RollNo> for CBSE, <RegistrationNo> for Transportation Dept. and <PAN> for Income Tax Dept. The search parameters for the API will be configured in the issuer portal of Digital Locker while configuring this API.',
    }),
    UDF2: Schema.String,
    UDF3: Schema.String,
    UDFn: Schema.String,
    UID: Schema.String.annotate({
      description:
        'Aadhaar number of the DigiLocker user searching for the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      jsonSchemaExamples: [123443211122],
    }),
  }),
  format: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Indicates the desired format of the certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format.\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details',
  }),
  orgId: Schema.String.annotate({
    description:
      'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
  }),
  ts: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'A timestamp value. This will be used to decode the keyHash element described below.',
  }),
  txn: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Transaction id.' }),
  ver: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'API version.' }),
})

export type PullURIRequest = Schema.Schema.Type<typeof PullURIRequestSchema>

export const PullURIResponseSchema = Schema.Struct({
  DocDetails: Schema.Struct({
    DOB: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The date of birth if sent in the original request.',
      jsonSchemaExamples: ['31-12-1990'],
    }),
    DataContent: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Enclose the base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
    }),
    DigiLockerId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'A unique 36 character DigiLocker Id as sent in the original request.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426655440000'],
    }),
    DocContent: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Enclose the Base64 byte encoded contents of PDF file in this element.',
    }),
    DocType: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The document type sent in the original request.',
      jsonSchemaExamples: ['INCER'],
    }),
    FullName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The full name if sent in the original request.',
      jsonSchemaExamples: ['Sunil Kumar'],
    }),
    UDF1: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Search parameters sent in the original request.',
      jsonSchemaExamples: [1333],
    }),
    UDF2: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Search parameters sent in the original request.',
      jsonSchemaExamples: [2016],
    }),
    UID: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The Aadhaar number if sent in the original request.',
      jsonSchemaExamples: [123412341234],
    }),
    URI: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'URI corresponding to the search criteria that identifies the document uniquely.',
      jsonSchemaExamples: ['in.gov.dept.state-INCER-1234567'],
    }),
  }).annotate({ description: 'Issuer can add meta content specific to document here.' }),
  ResponseStatus: Schema.Struct({
    Status: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: '1 for success, 0 for error and 9 for pending.' }),
    ts: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'A timestamp value as sent in the request.' }),
    txn: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Transaction id value as sent in the request.' }),
  }),
})

export type PullURIResponse = Schema.Schema.Type<typeof PullURIResponseSchema>

export const postYourPullDOCRequestAPIPathHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.optionalKey(Schema.String),
      'x-digilocker-hmac': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postYourPullURIRequestAPIPathHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.optionalKey(Schema.String),
      'x-digilocker-hmac': Schema.optionalKey(Schema.String),
    }),
  ),
})

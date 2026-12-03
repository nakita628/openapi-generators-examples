import { Type, type Static } from 'typebox'

export const PullDocRequestSchema = Type.Object(
  {
    DocDetails: Type.Object({
      DOB: Type.String({
        minLength: 1,
        description:
          'Date of birth of the DigiLocker user accessing the document/certificate as in Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        examples: ['31-12-1990'],
      }),
      DigiLockerId: Type.String({
        minLength: 1,
        description: 'A unique 36 character DigiLocker Id of the user account.',
        examples: ['123e4567-e89b-12d3-a456-426655440000'],
      }),
      FullName: Type.String({
        minLength: 1,
        description:
          'Name of the DigiLocker user accessing the document/certificate as in Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        examples: ['Sunil Kumar'],
      }),
      UID: Type.String({
        minLength: 1,
        description:
          'Aadhaar number of the DigiLocker user accessing the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        examples: [123456789012],
      }),
      URI: Type.String({
        minLength: 1,
        description: 'URI identifies the document uniquely.',
        examples: ['in.gov.kerala.edistrict-INCER-123456'],
      }),
    }),
    format: Type.String({
      minLength: 1,
      description:
        'The certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details.',
    }),
    orgId: Type.String({
      description:
        'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
    }),
    ts: Type.String({
      minLength: 1,
      description:
        'A timestamp value. This will be used to decode the keyHash element described below.',
    }),
    txn: Type.String({ description: 'Transaction id.' }),
    ver: Type.String({ minLength: 1, description: 'API version.' }),
  },
  { ref: 'PullDocRequest' },
)

export type PullDocRequest = Static<typeof PullDocRequestSchema>

export const PullDocResponseSchema = Type.Object(
  {
    DocDetails: Type.Object(
      {
        DataContent: Type.String({
          minLength: 1,
          description:
            'Enclose the Base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
        }),
        DocContent: Type.String({
          minLength: 1,
          description:
            'Enclose the Base64 byte encoded contents of PDF file in this element. The DocContent element should be sent only if the format attribute in the original request is sent as “pdf” or “both” or is absent.',
        }),
      },
      { description: 'Issuer can add meta content specific to document here.' },
    ),
    ResponseStatus: Type.Object({
      Status: Type.String({ minLength: 1, description: '1 for success, 0 for error.' }),
      ts: Type.String({ minLength: 1, description: 'A timestamp value as sent in the request.' }),
      txn: Type.String({ description: 'Transaction id value as sent in the request.' }),
    }),
  },
  { ref: 'PullDocResponse' },
)

export type PullDocResponse = Static<typeof PullDocResponseSchema>

export const PullURIRequestSchema = Type.Object(
  {
    DocDetails: Type.Object({
      DOB: Type.String({
        description:
          'Date of birth of the DigiLocker user searching for the document/certificate as on Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        examples: ['09-08-1989'],
      }),
      DigiLockerId: Type.String({
        description: 'A unique 36 character DigiLocker Id of the user account.',
        examples: ['123e4567-e89b-12d3-a456-426655440000'],
      }),
      DocType: Type.String({
        description: 'Digital Locker will pass the document type being searched in this parameter.',
        examples: ['Pdf'],
      }),
      FullName: Type.String({
        description:
          'Name of the DigiLocker user searching for the document/certificate as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        examples: ['Sunil'],
      }),
      Photo: Type.String({
        description:
          'The base 64 encoded contents of JPEG photograph as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
      }),
      UDF1: Type.String({
        description:
          'User defined search parameters to search a unique document/certificate. The <UDF> may be <RollNo> for CBSE, <RegistrationNo> for Transportation Dept. and <PAN> for Income Tax Dept. The search parameters for the API will be configured in the issuer portal of Digital Locker while configuring this API.',
      }),
      UDF2: Type.String(),
      UDF3: Type.String(),
      UDFn: Type.String(),
      UID: Type.String({
        description:
          'Aadhaar number of the DigiLocker user searching for the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        examples: [123443211122],
      }),
    }),
    format: Type.String({
      minLength: 1,
      description:
        'Indicates the desired format of the certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format.\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details',
    }),
    orgId: Type.String({
      description:
        'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
    }),
    ts: Type.String({
      minLength: 1,
      description:
        'A timestamp value. This will be used to decode the keyHash element described below.',
    }),
    txn: Type.String({ minLength: 1, description: 'Transaction id.' }),
    ver: Type.String({ minLength: 1, description: 'API version.' }),
  },
  { ref: 'PullURIRequest' },
)

export type PullURIRequest = Static<typeof PullURIRequestSchema>

export const PullURIResponseSchema = Type.Object(
  {
    DocDetails: Type.Object(
      {
        DOB: Type.String({
          minLength: 1,
          description: 'The date of birth if sent in the original request.',
          examples: ['31-12-1990'],
        }),
        DataContent: Type.String({
          minLength: 1,
          description:
            'Enclose the base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
        }),
        DigiLockerId: Type.String({
          minLength: 1,
          description: 'A unique 36 character DigiLocker Id as sent in the original request.',
          examples: ['123e4567-e89b-12d3-a456-426655440000'],
        }),
        DocContent: Type.String({
          minLength: 1,
          description: 'Enclose the Base64 byte encoded contents of PDF file in this element.',
        }),
        DocType: Type.String({
          minLength: 1,
          description: 'The document type sent in the original request.',
          examples: ['INCER'],
        }),
        FullName: Type.String({
          minLength: 1,
          description: 'The full name if sent in the original request.',
          examples: ['Sunil Kumar'],
        }),
        UDF1: Type.String({
          minLength: 1,
          description: 'Search parameters sent in the original request.',
          examples: [1333],
        }),
        UDF2: Type.String({
          minLength: 1,
          description: 'Search parameters sent in the original request.',
          examples: [2016],
        }),
        UID: Type.String({
          minLength: 1,
          description: 'The Aadhaar number if sent in the original request.',
          examples: [123412341234],
        }),
        URI: Type.String({
          minLength: 1,
          description:
            'URI corresponding to the search criteria that identifies the document uniquely.',
          examples: ['in.gov.dept.state-INCER-1234567'],
        }),
      },
      { description: 'Issuer can add meta content specific to document here.' },
    ),
    ResponseStatus: Type.Object({
      Status: Type.String({
        minLength: 1,
        description: '1 for success, 0 for error and 9 for pending.',
      }),
      ts: Type.String({ minLength: 1, description: 'A timestamp value as sent in the request.' }),
      txn: Type.String({
        minLength: 1,
        description: 'Transaction id value as sent in the request.',
      }),
    }),
  },
  { ref: 'PullURIResponse' },
)

export type PullURIResponse = Static<typeof PullURIResponseSchema>

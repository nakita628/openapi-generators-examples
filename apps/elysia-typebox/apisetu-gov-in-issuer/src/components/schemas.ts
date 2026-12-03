import { t } from 'elysia'

export const PullDocRequestSchema = t.Object({
  DocDetails: t.Object({
    DOB: t.String({
      minLength: 1,
      example: '31-12-1990',
      description:
        'Date of birth of the DigiLocker user accessing the document/certificate as in Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    }),
    DigiLockerId: t.String({
      minLength: 1,
      example: '123e4567-e89b-12d3-a456-426655440000',
      description: 'A unique 36 character DigiLocker Id of the user account.',
    }),
    FullName: t.String({
      minLength: 1,
      example: 'Sunil Kumar',
      description:
        'Name of the DigiLocker user accessing the document/certificate as in Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    }),
    UID: t.String({
      minLength: 1,
      example: 123456789012,
      description:
        'Aadhaar number of the DigiLocker user accessing the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    }),
    URI: t.String({
      minLength: 1,
      example: 'in.gov.kerala.edistrict-INCER-123456',
      description: 'URI identifies the document uniquely.',
    }),
  }),
  format: t.String({
    minLength: 1,
    description:
      'The certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details.',
  }),
  orgId: t.String({
    description:
      'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
  }),
  ts: t.String({
    minLength: 1,
    description:
      'A timestamp value. This will be used to decode the keyHash element described below.',
  }),
  txn: t.String({ description: 'Transaction id.' }),
  ver: t.String({ minLength: 1, description: 'API version.' }),
})

export const PullDocResponseSchema = t.Object({
  DocDetails: t.Object(
    {
      DataContent: t.String({
        minLength: 1,
        description:
          'Enclose the Base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
      }),
      DocContent: t.String({
        minLength: 1,
        description:
          'Enclose the Base64 byte encoded contents of PDF file in this element. The DocContent element should be sent only if the format attribute in the original request is sent as “pdf” or “both” or is absent.',
      }),
    },
    { description: 'Issuer can add meta content specific to document here.' },
  ),
  ResponseStatus: t.Object({
    Status: t.String({ minLength: 1, description: '1 for success, 0 for error.' }),
    ts: t.String({ minLength: 1, description: 'A timestamp value as sent in the request.' }),
    txn: t.String({ description: 'Transaction id value as sent in the request.' }),
  }),
})

export const PullURIRequestSchema = t.Object({
  DocDetails: t.Object({
    DOB: t.String({
      example: '09-08-1989',
      description:
        'Date of birth of the DigiLocker user searching for the document/certificate as on Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    }),
    DigiLockerId: t.String({
      example: '123e4567-e89b-12d3-a456-426655440000',
      description: 'A unique 36 character DigiLocker Id of the user account.',
    }),
    DocType: t.String({
      example: 'Pdf',
      description: 'Digital Locker will pass the document type being searched in this parameter.',
    }),
    FullName: t.String({
      example: 'Sunil',
      description:
        'Name of the DigiLocker user searching for the document/certificate as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    }),
    Photo: t.String({
      description:
        'The base 64 encoded contents of JPEG photograph as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    }),
    UDF1: t.String({
      description:
        'User defined search parameters to search a unique document/certificate. The <UDF> may be <RollNo> for CBSE, <RegistrationNo> for Transportation Dept. and <PAN> for Income Tax Dept. The search parameters for the API will be configured in the issuer portal of Digital Locker while configuring this API.',
    }),
    UDF2: t.String(),
    UDF3: t.String(),
    UDFn: t.String(),
    UID: t.String({
      example: 123443211122,
      description:
        'Aadhaar number of the DigiLocker user searching for the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
    }),
  }),
  format: t.String({
    minLength: 1,
    description:
      'Indicates the desired format of the certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format.\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details',
  }),
  orgId: t.String({
    description:
      'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
  }),
  ts: t.String({
    minLength: 1,
    description:
      'A timestamp value. This will be used to decode the keyHash element described below.',
  }),
  txn: t.String({ minLength: 1, description: 'Transaction id.' }),
  ver: t.String({ minLength: 1, description: 'API version.' }),
})

export const PullURIResponseSchema = t.Object({
  DocDetails: t.Object(
    {
      DOB: t.String({
        minLength: 1,
        example: '31-12-1990',
        description: 'The date of birth if sent in the original request.',
      }),
      DataContent: t.String({
        minLength: 1,
        description:
          'Enclose the base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
      }),
      DigiLockerId: t.String({
        minLength: 1,
        example: '123e4567-e89b-12d3-a456-426655440000',
        description: 'A unique 36 character DigiLocker Id as sent in the original request.',
      }),
      DocContent: t.String({
        minLength: 1,
        description: 'Enclose the Base64 byte encoded contents of PDF file in this element.',
      }),
      DocType: t.String({
        minLength: 1,
        example: 'INCER',
        description: 'The document type sent in the original request.',
      }),
      FullName: t.String({
        minLength: 1,
        example: 'Sunil Kumar',
        description: 'The full name if sent in the original request.',
      }),
      UDF1: t.String({
        minLength: 1,
        example: 1333,
        description: 'Search parameters sent in the original request.',
      }),
      UDF2: t.String({
        minLength: 1,
        example: 2016,
        description: 'Search parameters sent in the original request.',
      }),
      UID: t.String({
        minLength: 1,
        example: 123412341234,
        description: 'The Aadhaar number if sent in the original request.',
      }),
      URI: t.String({
        minLength: 1,
        example: 'in.gov.dept.state-INCER-1234567',
        description:
          'URI corresponding to the search criteria that identifies the document uniquely.',
      }),
    },
    { description: 'Issuer can add meta content specific to document here.' },
  ),
  ResponseStatus: t.Object({
    Status: t.String({
      minLength: 1,
      description: '1 for success, 0 for error and 9 for pending.',
    }),
    ts: t.String({ minLength: 1, description: 'A timestamp value as sent in the request.' }),
    txn: t.String({ minLength: 1, description: 'Transaction id value as sent in the request.' }),
  }),
})

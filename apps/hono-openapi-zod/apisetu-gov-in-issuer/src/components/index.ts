import * as z from 'zod'

export const PullDocRequestSchema = z
  .object({
    DocDetails: z.object({
      DOB: z
        .string()
        .min(1)
        .meta({
          description:
            'Date of birth of the DigiLocker user accessing the document/certificate as in Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
          examples: ['31-12-1990'],
        }),
      DigiLockerId: z
        .string()
        .min(1)
        .meta({
          description: 'A unique 36 character DigiLocker Id of the user account.',
          examples: ['123e4567-e89b-12d3-a456-426655440000'],
        }),
      FullName: z
        .string()
        .min(1)
        .meta({
          description:
            'Name of the DigiLocker user accessing the document/certificate as in Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
          examples: ['Sunil Kumar'],
        }),
      UID: z
        .string()
        .min(1)
        .meta({
          description:
            'Aadhaar number of the DigiLocker user accessing the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
          examples: [123456789012],
        }),
      URI: z
        .string()
        .min(1)
        .meta({
          description: 'URI identifies the document uniquely.',
          examples: ['in.gov.kerala.edistrict-INCER-123456'],
        }),
    }),
    format: z
      .string()
      .min(1)
      .meta({
        description:
          'The certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details.',
      }),
    orgId: z
      .string()
      .meta({
        description:
          'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
      }),
    ts: z
      .string()
      .min(1)
      .meta({
        description:
          'A timestamp value. This will be used to decode the keyHash element described below.',
      }),
    txn: z.string().meta({ description: 'Transaction id.' }),
    ver: z.string().min(1).meta({ description: 'API version.' }),
  })
  .meta({ ref: 'PullDocRequest' })

export type PullDocRequest = z.infer<typeof PullDocRequestSchema>

export const PullDocResponseSchema = z
  .object({
    DocDetails: z
      .object({
        DataContent: z
          .string()
          .min(1)
          .meta({
            description:
              'Enclose the Base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
          }),
        DocContent: z
          .string()
          .min(1)
          .meta({
            description:
              'Enclose the Base64 byte encoded contents of PDF file in this element. The DocContent element should be sent only if the format attribute in the original request is sent as “pdf” or “both” or is absent.',
          }),
      })
      .meta({ description: 'Issuer can add meta content specific to document here.' }),
    ResponseStatus: z.object({
      Status: z.string().min(1).meta({ description: '1 for success, 0 for error.' }),
      ts: z.string().min(1).meta({ description: 'A timestamp value as sent in the request.' }),
      txn: z.string().meta({ description: 'Transaction id value as sent in the request.' }),
    }),
  })
  .meta({ ref: 'PullDocResponse' })

export type PullDocResponse = z.infer<typeof PullDocResponseSchema>

export const PullURIRequestSchema = z
  .object({
    DocDetails: z.object({
      DOB: z
        .string()
        .meta({
          description:
            'Date of birth of the DigiLocker user searching for the document/certificate as on Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
          examples: ['09-08-1989'],
        }),
      DigiLockerId: z
        .string()
        .meta({
          description: 'A unique 36 character DigiLocker Id of the user account.',
          examples: ['123e4567-e89b-12d3-a456-426655440000'],
        }),
      DocType: z
        .string()
        .meta({
          description:
            'Digital Locker will pass the document type being searched in this parameter.',
          examples: ['Pdf'],
        }),
      FullName: z
        .string()
        .meta({
          description:
            'Name of the DigiLocker user searching for the document/certificate as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
          examples: ['Sunil'],
        }),
      Photo: z
        .string()
        .meta({
          description:
            'The base 64 encoded contents of JPEG photograph as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        }),
      UDF1: z
        .string()
        .meta({
          description:
            'User defined search parameters to search a unique document/certificate. The <UDF> may be <RollNo> for CBSE, <RegistrationNo> for Transportation Dept. and <PAN> for Income Tax Dept. The search parameters for the API will be configured in the issuer portal of Digital Locker while configuring this API.',
        }),
      UDF2: z.string(),
      UDF3: z.string(),
      UDFn: z.string(),
      UID: z
        .string()
        .meta({
          description:
            'Aadhaar number of the DigiLocker user searching for the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
          examples: [123443211122],
        }),
    }),
    format: z
      .string()
      .min(1)
      .meta({
        description:
          'Indicates the desired format of the certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format.\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details',
      }),
    orgId: z
      .string()
      .meta({
        description:
          'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
      }),
    ts: z
      .string()
      .min(1)
      .meta({
        description:
          'A timestamp value. This will be used to decode the keyHash element described below.',
      }),
    txn: z.string().min(1).meta({ description: 'Transaction id.' }),
    ver: z.string().min(1).meta({ description: 'API version.' }),
  })
  .meta({ ref: 'PullURIRequest' })

export type PullURIRequest = z.infer<typeof PullURIRequestSchema>

export const PullURIResponseSchema = z
  .object({
    DocDetails: z
      .object({
        DOB: z
          .string()
          .min(1)
          .meta({
            description: 'The date of birth if sent in the original request.',
            examples: ['31-12-1990'],
          }),
        DataContent: z
          .string()
          .min(1)
          .meta({
            description:
              'Enclose the base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
          }),
        DigiLockerId: z
          .string()
          .min(1)
          .meta({
            description: 'A unique 36 character DigiLocker Id as sent in the original request.',
            examples: ['123e4567-e89b-12d3-a456-426655440000'],
          }),
        DocContent: z
          .string()
          .min(1)
          .meta({
            description: 'Enclose the Base64 byte encoded contents of PDF file in this element.',
          }),
        DocType: z
          .string()
          .min(1)
          .meta({
            description: 'The document type sent in the original request.',
            examples: ['INCER'],
          }),
        FullName: z
          .string()
          .min(1)
          .meta({
            description: 'The full name if sent in the original request.',
            examples: ['Sunil Kumar'],
          }),
        UDF1: z
          .string()
          .min(1)
          .meta({
            description: 'Search parameters sent in the original request.',
            examples: [1333],
          }),
        UDF2: z
          .string()
          .min(1)
          .meta({
            description: 'Search parameters sent in the original request.',
            examples: [2016],
          }),
        UID: z
          .string()
          .min(1)
          .meta({
            description: 'The Aadhaar number if sent in the original request.',
            examples: [123412341234],
          }),
        URI: z
          .string()
          .min(1)
          .meta({
            description:
              'URI corresponding to the search criteria that identifies the document uniquely.',
            examples: ['in.gov.dept.state-INCER-1234567'],
          }),
      })
      .meta({ description: 'Issuer can add meta content specific to document here.' }),
    ResponseStatus: z.object({
      Status: z
        .string()
        .min(1)
        .meta({ description: '1 for success, 0 for error and 9 for pending.' }),
      ts: z.string().min(1).meta({ description: 'A timestamp value as sent in the request.' }),
      txn: z.string().min(1).meta({ description: 'Transaction id value as sent in the request.' }),
    }),
  })
  .meta({ ref: 'PullURIResponse' })

export type PullURIResponse = z.infer<typeof PullURIResponseSchema>

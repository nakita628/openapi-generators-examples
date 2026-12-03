import * as v from 'valibot'

export const PullDocRequestSchema = v.pipe(
  v.object({
    DocDetails: v.object({
      DOB: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Date of birth of the DigiLocker user accessing the document/certificate as in Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        ),
        v.metadata({ examples: ['31-12-1990'] }),
      ),
      DigiLockerId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('A unique 36 character DigiLocker Id of the user account.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426655440000'] }),
      ),
      FullName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Name of the DigiLocker user accessing the document/certificate as in Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        ),
        v.metadata({ examples: ['Sunil Kumar'] }),
      ),
      UID: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Aadhaar number of the DigiLocker user accessing the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        ),
        v.metadata({ examples: [123456789012] }),
      ),
      URI: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('URI identifies the document uniquely.'),
        v.metadata({ examples: ['in.gov.kerala.edistrict-INCER-123456'] }),
      ),
    }),
    format: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details.',
      ),
    ),
    orgId: v.pipe(
      v.string(),
      v.description(
        'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
      ),
    ),
    ts: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'A timestamp value. This will be used to decode the keyHash element described below.',
      ),
    ),
    txn: v.pipe(v.string(), v.description('Transaction id.')),
    ver: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('API version.')),
  }),
  v.metadata({ ref: 'PullDocRequest' }),
)

export type PullDocRequest = v.InferOutput<typeof PullDocRequestSchema>

export const PullDocResponseSchema = v.pipe(
  v.object({
    DocDetails: v.pipe(
      v.object({
        DataContent: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Enclose the Base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
          ),
        ),
        DocContent: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Enclose the Base64 byte encoded contents of PDF file in this element. The DocContent element should be sent only if the format attribute in the original request is sent as “pdf” or “both” or is absent.',
          ),
        ),
      }),
      v.description('Issuer can add meta content specific to document here.'),
    ),
    ResponseStatus: v.object({
      Status: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('1 for success, 0 for error.'),
      ),
      ts: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('A timestamp value as sent in the request.'),
      ),
      txn: v.pipe(v.string(), v.description('Transaction id value as sent in the request.')),
    }),
  }),
  v.metadata({ ref: 'PullDocResponse' }),
)

export type PullDocResponse = v.InferOutput<typeof PullDocResponseSchema>

export const PullURIRequestSchema = v.pipe(
  v.object({
    DocDetails: v.object({
      DOB: v.pipe(
        v.string(),
        v.description(
          'Date of birth of the DigiLocker user searching for the document/certificate as on Aadhaar in DD-MM-YYYY format. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        ),
        v.metadata({ examples: ['09-08-1989'] }),
      ),
      DigiLockerId: v.pipe(
        v.string(),
        v.description('A unique 36 character DigiLocker Id of the user account.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426655440000'] }),
      ),
      DocType: v.pipe(
        v.string(),
        v.description(
          'Digital Locker will pass the document type being searched in this parameter.',
        ),
        v.metadata({ examples: ['Pdf'] }),
      ),
      FullName: v.pipe(
        v.string(),
        v.description(
          'Name of the DigiLocker user searching for the document/certificate as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        ),
        v.metadata({ examples: ['Sunil'] }),
      ),
      Photo: v.pipe(
        v.string(),
        v.description(
          'The base 64 encoded contents of JPEG photograph as on Aadhaar. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        ),
      ),
      UDF1: v.pipe(
        v.string(),
        v.description(
          'User defined search parameters to search a unique document/certificate. The <UDF> may be <RollNo> for CBSE, <RegistrationNo> for Transportation Dept. and <PAN> for Income Tax Dept. The search parameters for the API will be configured in the issuer portal of Digital Locker while configuring this API.',
        ),
      ),
      UDF2: v.string(),
      UDF3: v.string(),
      UDFn: v.string(),
      UID: v.pipe(
        v.string(),
        v.description(
          'Aadhaar number of the DigiLocker user searching for the document/certificate. This is an optional parameter and will be sent only if the issuer opts for it while configuring the API on Digital Locker Issuer Portal.',
        ),
        v.metadata({ examples: [123443211122] }),
      ),
    }),
    format: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Indicates the desired format of the certificate data in the response. Possible values of this attribute are:\n  xml: for certificate data in machine readable xml format.\n  pdf: for certificate data in printable pdf format\n  both: for certificate data in both xml and pdf format. If the format attribute is not present in the request, then the API must return Base64 encoded PDF data in the response. Please see the response section below for more details',
      ),
    ),
    orgId: v.pipe(
      v.string(),
      v.description(
        'Org Id is the user id provided to the Digital Locker application by the issuer application for accessing the API.',
      ),
    ),
    ts: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'A timestamp value. This will be used to decode the keyHash element described below.',
      ),
    ),
    txn: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Transaction id.')),
    ver: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('API version.')),
  }),
  v.metadata({ ref: 'PullURIRequest' }),
)

export type PullURIRequest = v.InferOutput<typeof PullURIRequestSchema>

export const PullURIResponseSchema = v.pipe(
  v.object({
    DocDetails: v.pipe(
      v.object({
        DOB: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The date of birth if sent in the original request.'),
          v.metadata({ examples: ['31-12-1990'] }),
        ),
        DataContent: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Enclose the base64 byte encoded certificate metadata in XML format. The DataContent element should be sent only if the original request contains format attribute as “xml” or “both”.',
          ),
        ),
        DigiLockerId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('A unique 36 character DigiLocker Id as sent in the original request.'),
          v.metadata({ examples: ['123e4567-e89b-12d3-a456-426655440000'] }),
        ),
        DocContent: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Enclose the Base64 byte encoded contents of PDF file in this element.'),
        ),
        DocType: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The document type sent in the original request.'),
          v.metadata({ examples: ['INCER'] }),
        ),
        FullName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The full name if sent in the original request.'),
          v.metadata({ examples: ['Sunil Kumar'] }),
        ),
        UDF1: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Search parameters sent in the original request.'),
          v.metadata({ examples: [1333] }),
        ),
        UDF2: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Search parameters sent in the original request.'),
          v.metadata({ examples: [2016] }),
        ),
        UID: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The Aadhaar number if sent in the original request.'),
          v.metadata({ examples: [123412341234] }),
        ),
        URI: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'URI corresponding to the search criteria that identifies the document uniquely.',
          ),
          v.metadata({ examples: ['in.gov.dept.state-INCER-1234567'] }),
        ),
      }),
      v.description('Issuer can add meta content specific to document here.'),
    ),
    ResponseStatus: v.object({
      Status: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('1 for success, 0 for error and 9 for pending.'),
      ),
      ts: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('A timestamp value as sent in the request.'),
      ),
      txn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Transaction id value as sent in the request.'),
      ),
    }),
  }),
  v.metadata({ ref: 'PullURIResponse' }),
)

export type PullURIResponse = v.InferOutput<typeof PullURIResponseSchema>

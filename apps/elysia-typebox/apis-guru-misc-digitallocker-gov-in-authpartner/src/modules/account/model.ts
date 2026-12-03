import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  PushURIToAccountIdBody: t.Form({
    action: t.Optional(
      t.String({
        description:
          'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
      }),
    ),
    clientid: t.Optional(
      t.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    digilockerid: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
      }),
    ),
    docid: t.Optional(
      t.String({
        description:
          'A unique number of the document. This id will be unique within the document type issued by the issuer.',
      }),
    ),
    hmac: t.Optional(
      t.File({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    issuedate: t.Optional(
      t.String({ description: 'The issue date of the document in DDMMYYYY format.' }),
    ),
    ts: t.Optional(
      t.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
    uri: t.Optional(t.String({ description: 'This is the unique identifier of the document.' })),
    validfrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
      }),
    ),
    validto: t.Optional(
      t.String({ description: 'The expiry date of the document in DDMMYYYY format.' }),
    ),
  }),
  PushURIToAccountIdResponse200: t.Unknown(),
  PushURIToAccountIdResponse400: t.Object({
    error: t.Optional(t.String({ description: 'invalid_parameter' })),
    error_description: t.Optional(
      t.String({
        description:
          'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  URI parameter is missing or invalid  Doctype parameter is missing or invalid  Description parameter is missing or invalid  Docid parameter is missing or invalid  Issuedate parameter is missing orinvalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid   URI already exists in this account   URI already exists in another account',
      }),
    ),
  }),
  PushURIToAccountIdResponse401: t.Object({
    error: t.Optional(t.String({ description: 'invalid_client_id' })),
    error_description: t.Optional(t.String({ description: 'The client_id parameter is invalid' })),
  }),
  PushURIToAccountIdResponse404: t.Object({
    error: t.Optional(t.String({ description: 'invalid_digilocker_id' })),
    error_description: t.Optional(
      t.String({ description: 'The digilockerid parameter is invalid' }),
    ),
  }),
  PushURIToAccountIdResponse500: t.Object({
    error: t.Optional(t.String({ description: 'unexpected_error' })),
    error_description: t.Optional(t.String({ description: 'Internal server error' })),
  }),
  VerifyAccountIdBody: t.Form({
    clientid: t.Optional(
      t.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    hmac: t.Optional(
      t.File({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    mobile: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      }),
    ),
    ts: t.Optional(
      t.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
    uid: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
      }),
    ),
  }),
  VerifyAccountIdResponse400: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
  VerifyAccountIdResponse401: t.Object({
    error: t.Optional(t.String({ description: 'invalid_client_id' })),
    error_description: t.Optional(t.String({ description: 'The client_id parameter is invalid' })),
  }),
  VerifyAccountIdResponse500: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}

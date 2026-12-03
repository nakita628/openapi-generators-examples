import { t, type UnwrapSchema } from 'elysia'
import {
  Response10Schema,
  Response11Schema,
  Response12Schema,
  Response7Schema,
  Response8Schema,
  Response9Schema,
} from '../../components/schemas'

export const SignupModel = {
  VerifyOTPIdBody: t.Form({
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
    otp: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The OTP provided by the user.' }),
    ),
    ts: t.Optional(
      t.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
  }),
  VerifyOTPIdResponse400: t.Union([Response7Schema, Response8Schema, Response9Schema]),
  VerifyOTPIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_client_id' })),
    error_description: t.Optional(t.String({ example: 'The client_id parameter is invalid' })),
  }),
  VerifyOTPIdResponse500: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
  SIGNUPIdBody: t.Form({
    clientid: t.Optional(
      t.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    consent: t.Optional(
      t.String({
        description:
          'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
      }),
    ),
    demoauth: t.Optional(
      t.String({
        description:
          'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
      }),
    ),
    dob: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
      }),
    ),
    gender: t.Optional(
      t.UnionEnum(['M', 'F', 'T'], {
        description:
          'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
        default: undefined,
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
    name: t.Optional(
      t.String({ description: 'This is name of the user as mentioned in Aadhaar.' }),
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
    verification: t.Optional(
      t.String({
        description:
          'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
      }),
    ),
  }),
  SIGNUPIdResponse400: t.Union([Response10Schema, Response11Schema, Response12Schema]),
  SIGNUPIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_client_id' })),
    error_description: t.Optional(t.String({ example: 'The client_id parameter is invalid' })),
  }),
  SIGNUPIdResponse500: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
} as const

export type SignupModel = { [k in keyof typeof SignupModel]: UnwrapSchema<(typeof SignupModel)[k]> }

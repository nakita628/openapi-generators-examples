import { t, type UnwrapSchema } from 'elysia'

export const StatisticsModel = {
  GetStatisticsIdBody: t.Form({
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
    ts: t.Optional(
      t.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
  }),
  GetStatisticsIdResponse400: t.Object({
    error: t.Optional(t.String({ description: 'invalid_parameter' })),
    error_description: t.Optional(
      t.String({
        description:
          'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
      }),
    ),
  }),
  GetStatisticsIdResponse401: t.Object({
    error: t.Optional(t.String({ description: 'invalid_client_id' })),
    error_description: t.Optional(t.String({ description: 'The client_id parameter is invalid' })),
  }),
  GetStatisticsIdResponse500: t.Object({
    error: t.Optional(t.String({ description: 'unexpected_error' })),
    error_description: t.Optional(t.String({ description: 'Internal server error' })),
  }),
} as const

export type StatisticsModel = {
  [k in keyof typeof StatisticsModel]: UnwrapSchema<(typeof StatisticsModel)[k]>
}

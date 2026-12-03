import { t, type UnwrapSchema } from 'elysia'

export const GetdataendpointModel = {
  GetDataEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDataEndpointBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
      }),
    ),
    APIName: t.UnionEnum(
      [
        'PUT_MEDIA',
        'GET_MEDIA',
        'LIST_FRAGMENTS',
        'GET_MEDIA_FOR_FRAGMENT_LIST',
        'GET_HLS_STREAMING_SESSION_URL',
        'GET_DASH_STREAMING_SESSION_URL',
        'GET_CLIP',
        'GET_IMAGES',
      ],
      {
        description: 'The name of the API action for which to get an endpoint.',
        default: undefined,
      },
    ),
  }),
} as const

export type GetdataendpointModel = {
  [k in keyof typeof GetdataendpointModel]: UnwrapSchema<(typeof GetdataendpointModel)[k]>
}

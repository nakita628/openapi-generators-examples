import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FragmentNumberStringSchema } from '../components'

export const getMediaForFragmentListHandler = new Hono().post(
  '/getMediaForFragmentList',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      StreamName: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9_.-]+',
          minLength: 1,
          maxLength: 256,
          description:
            'The name of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamARN</code> parameter.',
        }),
      ),
      StreamARN: Type.Optional(
        Type.String({
          pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
          minLength: 1,
          maxLength: 1024,
          description:
            'The Amazon Resource Name (ARN) of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamName</code> parameter.',
        }),
      ),
      Fragments: Type.Array(FragmentNumberStringSchema, {
        minItems: 1,
        maxItems: 1000,
        description:
          'A list of the numbers of fragments for which to retrieve media. You retrieve these values with <a>ListFragments</a>.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

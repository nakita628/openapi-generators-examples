import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ClipFragmentSelectorTypeSchema, ClipTimestampRangeSchema } from '../components'

export const getClipHandler = new Hono().post(
  '/getClip',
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
            '<p>The name of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
        }),
      ),
      StreamARN: Type.Optional(
        Type.String({
          pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
          minLength: 1,
          maxLength: 1024,
          description:
            '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
        }),
      ),
      ClipFragmentSelector: Type.Object(
        {
          FragmentSelectorType: Type.Optional(
            Type.Intersect([
              ClipFragmentSelectorTypeSchema,
              Type.Any({
                description: 'The origin of the timestamps to use (Server or Producer).',
              }),
            ]),
          ),
          TimestampRange: Type.Optional(
            Type.Intersect([
              ClipTimestampRangeSchema,
              Type.Any({ description: 'The range of timestamps to return.' }),
            ]),
          ),
        },
        {
          description:
            '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the clip will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p>',
        },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

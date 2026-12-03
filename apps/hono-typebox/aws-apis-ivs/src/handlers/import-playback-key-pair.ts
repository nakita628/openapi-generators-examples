import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema } from '../components'

export const importPlaybackKeyPairHandler = new Hono().post(
  '/ImportPlaybackKeyPair',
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
      name: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9-_]*$',
          minLength: 0,
          maxLength: 128,
          description: 'Playback-key-pair name. The value does not need to be unique.',
        }),
      ),
      publicKeyMaterial: Type.String({
        description: 'The public portion of a customer-generated key pair.',
      }),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

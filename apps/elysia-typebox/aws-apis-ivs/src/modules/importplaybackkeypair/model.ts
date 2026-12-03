import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const ImportplaybackkeypairModel = {
  ImportPlaybackKeyPairHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportPlaybackKeyPairBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]*$',
        minLength: 0,
        maxLength: 128,
        description: 'Playback-key-pair name. The value does not need to be unique.',
      }),
    ),
    publicKeyMaterial: t.String({
      description: 'The public portion of a customer-generated key pair.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      }),
    ),
  }),
} as const

export type ImportplaybackkeypairModel = {
  [k in keyof typeof ImportplaybackkeypairModel]: UnwrapSchema<
    (typeof ImportplaybackkeypairModel)[k]
  >
}

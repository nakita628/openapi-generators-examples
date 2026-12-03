import { t, type UnwrapSchema } from 'elysia'
import { CodedErrorSchema } from '../../components/schemas'

export const RemotesModel = {
  registerRemotePushDeviceBody: t.Object({
    realm_uuid: t.String({
      example: '9aa61d0b-8ce5-488d-8e9e-fedc346e6836',
      description: 'The UUID of the realm to which the push device\nbeing registered belongs.\n',
    }),
    token_id: t.String({
      example: '+wKIhyAx/Eg=',
      description:
        'The `token_id` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n\n**Changes**: New in Zulip 12.0 (feature level 468),\nreplacing `push_account_id`.\n',
    }),
    encrypted_push_registration: t.String({
      example: 'encrypted-push-registration-data',
      description:
        'The `encrypted_push_registration` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
    }),
    bouncer_public_key: t.String({
      example: 'bouncer-public-key',
      description:
        'The `bouncer_public_key` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
    }),
  }),
  registerRemotePushDeviceResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  registerRemotePushDeviceResponse403: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type RemotesModel = {
  [k in keyof typeof RemotesModel]: UnwrapSchema<(typeof RemotesModel)[k]>
}

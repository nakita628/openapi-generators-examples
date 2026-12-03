import { t, type UnwrapSchema } from 'elysia'
import { VoiceConnectorItemSchema } from '../../components/schemas'

export const VoiceConnectorGroupsModel = {
  ListVoiceConnectorGroupsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListVoiceConnectorGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVoiceConnectorGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVoiceConnectorGroupBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The name of the Amazon Chime Voice Connector group.',
    }),
    VoiceConnectorItems: t.Optional(
      t.Array(VoiceConnectorItemSchema, {
        description: 'The Amazon Chime Voice Connectors to route inbound calls to.',
      }),
    ),
  }),
  GetVoiceConnectorGroupParams: t.Object({
    voiceConnectorGroupId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetVoiceConnectorGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVoiceConnectorGroupParams: t.Object({
    voiceConnectorGroupId: t.String({ pattern: '.*\\S.*' }),
  }),
  UpdateVoiceConnectorGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVoiceConnectorGroupBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The name of the Amazon Chime Voice Connector group.',
    }),
    VoiceConnectorItems: t.Array(VoiceConnectorItemSchema, {
      description: 'The <code>VoiceConnectorItems</code> to associate with the group.',
    }),
  }),
  DeleteVoiceConnectorGroupParams: t.Object({
    voiceConnectorGroupId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteVoiceConnectorGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type VoiceConnectorGroupsModel = {
  [k in keyof typeof VoiceConnectorGroupsModel]: UnwrapSchema<(typeof VoiceConnectorGroupsModel)[k]>
}

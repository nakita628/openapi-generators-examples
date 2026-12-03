import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema,
  CreateVoiceConnectorGroupResponseSchema,
  DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema,
  E164PhoneNumberSchema,
  GetVoiceConnectorGroupResponseSchema,
  ListVoiceConnectorGroupsResponseSchema,
  UpdateVoiceConnectorGroupResponseSchema,
  VoiceConnectorItemSchema,
} from '../components'

const t = initTRPC.create()

export const voiceConnectorGroupsRouter = t.router({
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationAssociatePhoneNumbers: t.procedure
    .input(
      type({
        voiceConnectorGroupId: type('string').and(/.*\S.*/),
        operation: "'associate-phone-numbers'",
        E164PhoneNumbers: type(E164PhoneNumberSchema)
          .array()
          .describe('List of phone numbers, in E.164 format.'),
        'ForceAssociate?': type('boolean').describe(
          'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        ),
      }),
    )
    .output(AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorGroups: t.procedure
    .input(
      type({
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListVoiceConnectorGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorGroups: t.procedure
    .input(
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the Amazon Chime Voice Connector group.'),
        'VoiceConnectorItems?': type(VoiceConnectorItemSchema)
          .array()
          .describe('The Amazon Chime Voice Connectors to route inbound calls to.'),
      }),
    )
    .output(CreateVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(type({ voiceConnectorGroupId: type('string').and(/.*\S.*/) }))
    .output(GetVoiceConnectorGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(
      type({
        voiceConnectorGroupId: type('string').and(/.*\S.*/),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the Amazon Chime Voice Connector group.'),
        VoiceConnectorItems: type(VoiceConnectorItemSchema)
          .array()
          .describe('The <code>VoiceConnectorItems</code> to associate with the group.'),
      }),
    )
    .output(UpdateVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(type({ voiceConnectorGroupId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationDisassociatePhoneNumbers: t.procedure
    .input(
      type({
        voiceConnectorGroupId: type('string').and(/.*\S.*/),
        operation: "'disassociate-phone-numbers'",
        E164PhoneNumbers: type(E164PhoneNumberSchema)
          .array()
          .describe('List of phone numbers, in E.164 format.'),
      }),
    )
    .output(DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

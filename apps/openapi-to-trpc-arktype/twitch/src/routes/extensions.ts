import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateExtensionSecretResponseSchema,
  GetExtensionConfigurationSegmentResponseSchema,
  GetExtensionLiveChannelsResponseSchema,
  GetExtensionSecretsResponseSchema,
  GetExtensionTransactionsResponseSchema,
  GetExtensionsResponseSchema,
  GetReleasedExtensionsResponseSchema,
  SendExtensionPubSubMessageBodySchema,
  SetExtensionConfigurationSegmentBodySchema,
} from '../components'

const t = initTRPC.create()

export const extensionsRouter = t.router({
  getExtensionsTransactions: t.procedure
    .input(
      type({
        extension_id: 'string',
        'id?': 'string[]',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetExtensionTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsConfigurations: t.procedure
    .input(
      type({
        'broadcaster_id?': 'string',
        extension_id: 'string',
        segment: "'broadcaster' | 'developer' | 'global'",
      }),
    )
    .output(GetExtensionConfigurationSegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtensionsConfigurations: t.procedure
    .input(SetExtensionConfigurationSegmentBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtensionsRequiredConfiguration: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        extension_id: type('string').describe('The ID of the extension to update.'),
        extension_version: type('string').describe('The version of the extension to update.'),
        required_configuration: type('string').describe(
          'The required\\_configuration string to use with the extension.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionsPubsub: t.procedure.input(SendExtensionPubSubMessageBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtensionsLive: t.procedure
    .input(
      type({
        extension_id: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetExtensionLiveChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsJwtSecrets: t.procedure.output(GetExtensionSecretsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postExtensionsJwtSecrets: t.procedure
    .input(
      type({
        extension_id: 'string',
        'delay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CreateExtensionSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionsChat: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        text: type('string').describe(
          'The message. The message may contain a maximum of 280 characters.',
        ),
        extension_id: type('string').describe(
          'The ID of the extension that’s sending the chat message.',
        ),
        extension_version: type('string').describe('The extension’s version number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensions: t.procedure
    .input(type({ extension_id: 'string', 'extension_version?': 'string' }))
    .output(GetExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsReleased: t.procedure
    .input(type({ extension_id: 'string', 'extension_version?': 'string' }))
    .output(GetReleasedExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

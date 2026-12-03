import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetReactionsResponseSchema,
  GetRepliesResponseSchema,
  MessageActionRequestSchema,
  MessageRequestSchema,
  MessageResponseSchema,
  MessageWithPendingMetadataResponseSchema,
  ReactionRemovalResponseSchema,
  ReactionResponseSchema,
  SendReactionRequestSchema,
  UserObjectRequestSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesId: t.procedure.output(MessageWithPendingMetadataResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMessagesId: t.procedure
    .input(
      type({
        id: 'string',
        set: type({ '[string]': 'unknown' }).describe('Sets new field values'),
        'skip_enrich_url?': type('boolean').describe(
          'Do not try to enrich the links within message',
        ),
        unset: type('string[]').describe('Array of field names to unset'),
        'user?': UserObjectRequestSchema,
        'user_id?': 'string',
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesId: t.procedure
    .input(
      type({
        id: 'string',
        message: MessageRequestSchema,
        'pending_message_metadata?': type({ '[string]': 'string' }),
        'skip_enrich_url?': type('boolean').describe(
          'Do not try to enrich the links within message',
        ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesId: t.procedure.output(MessageResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMessagesIdAction: t.procedure
    .input(MessageActionRequestSchema)
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesIdCommit: t.procedure.output(MessageResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMessagesIdReaction: t.procedure
    .input(SendReactionRequestSchema)
    .output(ReactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesIdReactionType: t.procedure.output(ReactionRemovalResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMessagesIdReactions: t.procedure.output(GetReactionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMessagesIdTranslate: t.procedure
    .input(
      type({
        id: 'string',
        language: type
          .enumerated(
            'af',
            'sq',
            'am',
            'ar',
            'az',
            'bn',
            'bs',
            'bg',
            'zh',
            'zh-TW',
            'hr',
            'cs',
            'da',
            'fa-AF',
            'nl',
            'en',
            'et',
            'fi',
            'fr',
            'fr-CA',
            'ka',
            'de',
            'el',
            'ha',
            'he',
            'hi',
            'hu',
            'id',
            'it',
            'ja',
            'ko',
            'lv',
            'ms',
            'no',
            'fa',
            'ps',
            'pl',
            'pt',
            'ro',
            'ru',
            'sr',
            'sk',
            'sl',
            'so',
            'es',
            'es-MX',
            'sw',
            'sv',
            'tl',
            'ta',
            'th',
            'tr',
            'uk',
            'ur',
            'vi',
          )
          .describe('Language to translate message to'),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesParentIdReplies: t.procedure.output(GetRepliesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

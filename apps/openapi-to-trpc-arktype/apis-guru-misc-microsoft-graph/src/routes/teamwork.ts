import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkSchema,
  MicrosoftGraphWorkforceIntegrationCollectionResponseSchema,
  MicrosoftGraphWorkforceIntegrationSchema,
} from '../components'

const t = initTRPC.create()

export const teamworkRouter = t.router({
  getTeamwork: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'workforceIntegrations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'workforceIntegrations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamwork: t.procedure
    .input(MicrosoftGraphTeamworkSchema)
    .output(MicrosoftGraphTeamworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamworkMicrosoftGraphSendActivityNotificationToRecipients: t.procedure
    .input(
      type({
        'activityType?': 'string | null',
        'chainId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'previewText?': type(MicrosoftGraphItemBodySchema).or(type(type({})).or('null')),
        'recipients?': type(
          type(MicrosoftGraphTeamworkNotificationRecipientSchema).or(type(type({})).or('null')),
        ).array(),
        'teamsAppId?': 'string | null',
        'templateParameters?': type(
          type(MicrosoftGraphKeyValuePairSchema).or(type(type({})).or('null')),
        ).array(),
        'topic?': type(MicrosoftGraphTeamworkActivityTopicSchema).or(type(type({})).or('null')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'apiVersion',
            'apiVersion desc',
            'displayName',
            'displayName desc',
            'encryption',
            'encryption desc',
            'isActive',
            'isActive desc',
            'supportedEntities',
            'supportedEntities desc',
            'url',
            'url desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'apiVersion' | 'displayName' | 'encryption' | 'isActive' | 'supportedEntities' | 'url'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkforceIntegrationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamworkWorkforceIntegrations: t.procedure
    .input(MicrosoftGraphWorkforceIntegrationSchema)
    .output(MicrosoftGraphWorkforceIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(
      type({
        'workforceIntegration-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'apiVersion' | 'displayName' | 'encryption' | 'isActive' | 'supportedEntities' | 'url'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkforceIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(type({ 'workforceIntegration-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(
      type({ 'workforceIntegration-id': 'string', body: MicrosoftGraphWorkforceIntegrationSchema }),
    )
    .output(MicrosoftGraphWorkforceIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

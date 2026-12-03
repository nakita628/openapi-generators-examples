import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphAppCatalogsSchema,
  MicrosoftGraphTeamsAppCollectionResponseSchema,
  MicrosoftGraphTeamsAppDefinitionCollectionResponseSchema,
  MicrosoftGraphTeamsAppDefinitionSchema,
  MicrosoftGraphTeamsAppSchema,
  MicrosoftGraphTeamworkBotSchema,
} from '../components'

const t = initTRPC.create()

export const appCatalogsRouter = t.router({
  getAppCatalogs: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'teamsApps'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'teamsApps'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAppCatalogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogs: t.procedure
    .input(MicrosoftGraphAppCatalogsSchema)
    .output(MicrosoftGraphAppCatalogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsApps: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'distributionMethod' | 'distributionMethod desc' | 'externalId' | 'externalId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'distributionMethod' | 'externalId' | 'appDefinitions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appDefinitions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppCatalogsTeamsApps: t.procedure
    .input(MicrosoftGraphTeamsAppSchema)
    .output(MicrosoftGraphTeamsAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(
      type({
        'teamsApp-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'distributionMethod' | 'externalId' | 'appDefinitions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appDefinitions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(type({ 'teamsApp-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(type({ 'teamsApp-id': 'string', body: MicrosoftGraphTeamsAppSchema }))
    .output(MicrosoftGraphTeamsAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitions: t.procedure
    .input(
      type({
        'teamsApp-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdBy',
            'createdBy desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'publishingState',
            'publishingState desc',
            'shortDescription',
            'shortDescription desc',
            'teamsAppId',
            'teamsAppId desc',
            'version',
            'version desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'publishingState' | 'shortDescription' | 'teamsAppId' | 'version' | 'bot'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'bot'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppCatalogsTeamsAppsTeamsAppIdAppDefinitions: t.procedure
    .input(type({ 'teamsApp-id': 'string', body: MicrosoftGraphTeamsAppDefinitionSchema }))
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsCount: t.procedure
    .input(type({ 'teamsApp-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(
      type({
        'teamsApp-id': 'string',
        'teamsAppDefinition-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'publishingState' | 'shortDescription' | 'teamsAppId' | 'version' | 'bot'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'bot'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(type({ 'teamsApp-id': 'string', 'teamsAppDefinition-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(
      type({
        'teamsApp-id': 'string',
        'teamsAppDefinition-id': 'string',
        body: MicrosoftGraphTeamsAppDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(
      type({
        'teamsApp-id': 'string',
        'teamsAppDefinition-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphTeamworkBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(type({ 'teamsApp-id': 'string', 'teamsAppDefinition-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(
      type({
        'teamsApp-id': 'string',
        'teamsAppDefinition-id': 'string',
        body: MicrosoftGraphTeamworkBotSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

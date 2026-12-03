import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDiscovererResponseSchema,
  CreateRegistryResponseSchema,
  CreateSchemaResponseSchema,
  DescribeCodeBindingResponseSchema,
  DescribeDiscovererResponseSchema,
  DescribeRegistryResponseSchema,
  DescribeSchemaResponseSchema,
  ExportSchemaResponseSchema,
  GetCodeBindingSourceResponseSchema,
  GetDiscoveredSchemaResponseSchema,
  GetDiscoveredSchemaVersionItemInputSchema,
  GetResourcePolicyResponseSchema,
  ListDiscoverersResponseSchema,
  ListRegistriesResponseSchema,
  ListSchemaVersionsResponseSchema,
  ListSchemasResponseSchema,
  PutCodeBindingResponseSchema,
  PutResourcePolicyResponseSchema,
  SearchSchemasResponseSchema,
  StartDiscovererResponseSchema,
  StopDiscovererResponseSchema,
  StringSchema,
  UpdateDiscovererResponseSchema,
  UpdateRegistryResponseSchema,
  UpdateSchemaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Discoverers: t.procedure
    .input(
      type({
        'discovererIdPrefix?': 'string',
        'limit?': 'number.integer',
        'nextToken?': 'string',
        'sourceArnPrefix?': 'string',
        'Limit?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListDiscoverersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Discoverers: t.procedure
    .input(
      type({
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A description for the discoverer.'),
        SourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
          .describe('The ARN of the event bus.'),
        'CrossAccount?': type('boolean').describe(
          'Support discovery of schemas in events sent to the bus from another account. (default: true).',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'Key-value pairs associated with a resource.',
        ),
      }),
    )
    .output(CreateDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryName: t.procedure
    .input(type({ registryName: 'string' }))
    .output(DescribeRegistryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RegistriesNameRegistryName: t.procedure
    .input(
      type({
        registryName: 'string',
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description of the registry to update.'),
      }),
    )
    .output(UpdateRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryName: t.procedure
    .input(
      type({
        registryName: 'string',
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A description of the registry to be created.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'Key-value pairs associated with a resource.',
        ),
      }),
    )
    .output(CreateRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryName: t.procedure
    .input(type({ registryName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(type({ registryName: 'string', schemaName: 'string', 'schemaVersion?': 'string' }))
    .output(DescribeSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(
      type({
        registryName: 'string',
        schemaName: 'string',
        'ClientTokenId?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('The ID of the client token.'),
        'Content?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          )
          .describe('The source of the schema definition.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description of the schema.'),
        'Type?': type("'OpenApi3' | 'JSONSchemaDraft4'").describe(
          'The schema type for the events schema.',
        ),
      }),
    )
    .output(UpdateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(
      type({
        registryName: 'string',
        schemaName: 'string',
        Content: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          )
          .describe('The source of the schema definition.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A description of the schema.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'Key-value pairs associated with a resource.',
        ),
        Type: type("'OpenApi3' | 'JSONSchemaDraft4'").describe('The type of schema.'),
      }),
    )
    .output(CreateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaName: t.procedure
    .input(type({ registryName: 'string', schemaName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DiscoverersIdDiscovererId: t.procedure
    .input(type({ discovererId: 'string' }))
    .output(DescribeDiscovererResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DiscoverersIdDiscovererId: t.procedure
    .input(
      type({
        discovererId: 'string',
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description of the discoverer to update.'),
        'CrossAccount?': type('boolean').describe(
          'Support discovery of schemas in events sent to the bus from another account. (default: true)',
        ),
      }),
    )
    .output(UpdateDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DiscoverersIdDiscovererId: t.procedure
    .input(type({ discovererId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Policy: t.procedure
    .input(type({ 'registryName?': 'string' }))
    .output(GetResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Policy: t.procedure
    .input(
      type({
        'registryName?': 'string',
        Policy: type('string').describe('The resource-based policy.'),
        'RevisionId?': type('string').describe('The revision ID of the policy.'),
      }),
    )
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Policy: t.procedure.input(type({ 'registryName?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersion: t.procedure
    .input(type({ registryName: 'string', schemaName: 'string', schemaVersion: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: t.procedure
    .input(
      type({
        language: 'string',
        registryName: 'string',
        schemaName: 'string',
        'schemaVersion?': 'string',
      }),
    )
    .output(DescribeCodeBindingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage: t.procedure
    .input(
      type({
        language: 'string',
        registryName: 'string',
        schemaName: 'string',
        'schemaVersion?': 'string',
      }),
    )
    .output(PutCodeBindingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType: t.procedure
    .input(
      type({
        registryName: 'string',
        schemaName: 'string',
        'schemaVersion?': 'string',
        type: 'string',
      }),
    )
    .output(ExportSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource: t.procedure
    .input(
      type({
        language: 'string',
        registryName: 'string',
        schemaName: 'string',
        'schemaVersion?': 'string',
      }),
    )
    .output(GetCodeBindingSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Discover: t.procedure
    .input(
      type({
        Events: type(type(GetDiscoveredSchemaVersionItemInputSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
          ),
        Type: type("'OpenApi3' | 'JSONSchemaDraft4'").describe('The type of event.'),
      }),
    )
    .output(GetDiscoveredSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Registries: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'nextToken?': 'string',
        'registryNamePrefix?': 'string',
        'scope?': 'string',
        'Limit?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListRegistriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'nextToken?': 'string',
        registryName: 'string',
        schemaName: 'string',
        'Limit?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListSchemaVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemas: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'nextToken?': 'string',
        registryName: 'string',
        'schemaNamePrefix?': 'string',
        'Limit?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RegistriesNameRegistryNameSchemasSearchKeywords: t.procedure
    .input(
      type({
        keywords: 'string',
        'limit?': 'number.integer',
        'nextToken?': 'string',
        registryName: 'string',
        'Limit?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(SearchSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiscoverersIdDiscovererIdStart: t.procedure
    .input(type({ discovererId: 'string' }))
    .output(StartDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiscoverersIdDiscovererIdStop: t.procedure
    .input(type({ discovererId: 'string' }))
    .output(StopDiscovererResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

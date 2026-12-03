import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalSearchResponseBodySchema,
  SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema,
  SearchApplicationTypesAnalyticsCollectionSchema,
  SearchApplicationTypesEventTypeSchema,
  SearchApplicationTypesSearchApplicationSchema,
  SearchApplicationTypesSearchApplicationTemplateSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  TypesResultSchema,
} from '../components'

const t = initTRPC.create()

export const applicationRouter = t.router({
  getApplicationSearchApplicationName: t.procedure
    .input(type({ name: TypesNameSchema }))
    .output(SearchApplicationTypesSearchApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationSearchApplicationName: t.procedure
    .input(
      type({
        name: TypesNameSchema,
        'create?': 'boolean',
        indices: type(TypesIndexNameSchema)
          .array()
          .describe('Indices that are part of the Search Application.'),
        'analytics_collection_name?': TypesNameSchema.describe(
          'Analytics collection associated to the Search Application.',
        ),
        'template?': SearchApplicationTypesSearchApplicationTemplateSchema.describe(
          'Search template to use on search operations.',
        ),
      }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationSearchApplicationName: t.procedure
    .input(type({ name: TypesNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationAnalyticsName: t.procedure
    .input(type({ name: type(TypesNameSchema).array() }))
    .output(type({ '[string]': SearchApplicationTypesAnalyticsCollectionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationAnalyticsName: t.procedure
    .input(type({ name: TypesNameSchema }))
    .output(SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationAnalyticsName: t.procedure
    .input(type({ name: TypesNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationAnalytics: t.procedure
    .output(type({ '[string]': SearchApplicationTypesAnalyticsCollectionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationSearchApplication: t.procedure
    .input(type({ 'q?': 'string', 'from?': 'number', 'size?': 'number' }))
    .output(
      type({
        count: 'number',
        results: type(SearchApplicationTypesSearchApplicationSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationAnalyticsCollectionNameEventEventType: t.procedure
    .input(
      type({
        collection_name: TypesNameSchema,
        event_type: SearchApplicationTypesEventTypeSchema,
        'debug?': 'boolean',
        body: type({}),
      }),
    )
    .output(type({ accepted: 'boolean', 'event?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationSearchApplicationNameRenderQuery: t.procedure
    .input(type({ name: TypesNameSchema, 'params?': type({ '[string]': type({}) }) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationSearchApplicationNameSearch: t.procedure
    .input(
      type({
        name: TypesNameSchema,
        'typed_keys?': 'boolean',
        'params?': type({ '[string]': type({}) }).describe(
          'Query parameters specific to this request, which will override any defaults specified in the template.',
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationSearchApplicationNameSearch: t.procedure
    .input(
      type({
        name: TypesNameSchema,
        'typed_keys?': 'boolean',
        'params?': type({ '[string]': type({}) }).describe(
          'Query parameters specific to this request, which will override any defaults specified in the template.',
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

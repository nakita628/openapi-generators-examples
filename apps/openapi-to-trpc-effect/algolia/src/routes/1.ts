import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AclSchema,
  ActionSchema,
  AddApiKeyResponseSchema,
  AnchoringSchema,
  ApiKeySchema,
  AroundLatLngSchema,
  AroundRadiusSchema,
  BatchResponseSchema,
  BrowseParamsSchema,
  BrowseResponseSchema,
  ClusterNameSchema,
  ConditionSchema,
  ConsequenceSchema,
  CreatedAtSchema,
  DataSizeSchema,
  DeletedAtSchema,
  DictionaryActionSchema,
  DictionaryEntrySchema,
  DictionaryTypeSchema,
  FacetFiltersSchema,
  FacetQuerySchema,
  FiltersSchema,
  GetApiKeyResponseSchema,
  GetTaskResponseSchema,
  HighlightResultSchema,
  HitsPerPageSchema,
  IdSchema,
  IndexNameSchema,
  IndexSettingsSchema,
  InsideBoundingBoxSchema,
  InsidePolygonSchema,
  KeyStringSchema,
  LanguagesSchema,
  ListIndicesResponseSchema,
  LogTypeSchema,
  MaxFacetHitsSchema,
  NbHitsSchema,
  NbRecordsSchema,
  NumericFiltersSchema,
  ObjectIDSchema,
  ObjectIDsSchema,
  OperationTypeSchema,
  PageSchema,
  ParametersHitsPerPageSchema,
  ParametersPageSchema,
  ParametersQuerySchema,
  ParamsAsStringSchema,
  QuerySchema,
  RuleIDSchema,
  RuleSchema,
  ScopeTypeSchema,
  SearchDictionaryEntriesResponseSchema,
  SearchForFacetValuesResponseSchema,
  SearchParamsSchema,
  SearchQuerySchema,
  SearchResponseSchema,
  SearchResultSchema,
  SearchStrategySchema,
  SearchSynonymsResponseSchema,
  SettingsResponseSchema,
  SourceSchema,
  SourcesSchema,
  StandardEntriesSchema,
  SupportedLanguageSchema,
  SynonymHitSchema,
  SynonymHitsSchema,
  SynonymTypeSchema,
  TagFiltersSchema,
  TaskIDSchema,
  TimeRangeSchema,
  UpdatedAtResponseSchema,
  UpdatedAtSchema,
  UserIDSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const _1Router = t.router({
  post1IndexesIndexNameQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          body: SearchParamsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesQueries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            requests: Schema.Array(SearchQuerySchema),
            strategy: Schema.optionalKey(SearchStrategySchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['requests', 'strategy'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ results: Schema.Array(SearchResultSchema) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['results'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameFacetsFacetNameQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          facetName: Schema.String,
          params: Schema.optionalKey(ParamsAsStringSchema),
          facetQuery: Schema.optionalKey(FacetQuerySchema),
          maxFacetHits: Schema.optionalKey(MaxFacetHitsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchForFacetValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameBrowse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          body: BrowseParamsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrowseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
              { objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' },
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            createdAt: CreatedAtSchema,
            taskID: TaskIDSchema,
            objectID: Schema.optionalKey(ObjectIDSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['createdAt', 'taskID', 'objectID'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['taskID', 'deletedAt'].includes(key)),
            ),
          )
          .annotate({ description: 'Response, taskID, and deletion timestamp.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameObjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
          attributesToRetrieve: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'The requested record.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameObjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
              { objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' },
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            taskID: Schema.optionalKey(TaskIDSchema),
            updatedAt: Schema.optionalKey(UpdatedAtSchema),
            objectID: Schema.optionalKey(ObjectIDSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['taskID', 'updatedAt', 'objectID'].includes(key)),
            ),
          )
          .annotate({
            description: 'Response, taskID, unique object identifier, and an update timestamp.',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameObjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['taskID', 'deletedAt'].includes(key)),
            ),
          )
          .annotate({ description: 'Response, taskID, and deletion timestamp.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameDeleteByQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          facetFilters: Schema.optionalKey(FacetFiltersSchema),
          filters: Schema.optionalKey(FiltersSchema),
          numericFilters: Schema.optionalKey(NumericFiltersSchema),
          tagFilters: Schema.optionalKey(TagFiltersSchema),
          aroundLatLng: Schema.optionalKey(AroundLatLngSchema),
          aroundRadius: Schema.optionalKey(AroundRadiusSchema),
          insideBoundingBox: Schema.optionalKey(InsideBoundingBoxSchema),
          insidePolygon: Schema.optionalKey(InsidePolygonSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameObjectIDPartial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
          createIfNotExists: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          body: Schema.Struct({}).annotate({ description: 'Attributes to update.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            taskID: Schema.optionalKey(TaskIDSchema),
            updatedAt: Schema.optionalKey(UpdatedAtSchema),
            objectID: Schema.optionalKey(ObjectIDSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['taskID', 'updatedAt', 'objectID'].includes(key)),
            ),
          )
          .annotate({
            description: 'Response, taskID, unique object identifier, and an update timestamp.',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          requests: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                action: ActionSchema,
                body: Schema.Struct({}).annotate({
                  description: 'Operation arguments (varies with specified `action`).',
                  jsonSchemaExamples: [
                    {
                      name: 'Betty Jane McCamey',
                      company: 'Vita Foods Inc.',
                      email: 'betty@mccamey.com',
                    },
                  ],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['action', 'body'].includes(key)),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            requests: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  action: ActionSchema,
                  body: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description: 'Operation arguments (varies with specified `action`).',
                    }),
                  ),
                  indexName: IndexNameSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['action', 'body', 'indexName'].includes(key)),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['requests'].includes(key)),
            ),
          )
          .annotate({ description: 'Batch parameters.' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            taskID: Schema.Record(Schema.String, TaskIDSchema).annotate({
              description: 'Task IDs. One for each index.',
            }),
            objectIDs: ObjectIDsSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['taskID', 'objectIDs'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            requests: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  attributesToRetrieve: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
                      jsonSchemaExamples: [['author', 'title', 'content']],
                    }),
                  ),
                  objectID: Schema.String.annotate({
                    description: 'Object ID for the record to retrieve.',
                    jsonSchemaExamples: ['product-1'],
                  }),
                  indexName: Schema.String.annotate({
                    description: 'Index from which to retrieve the records.',
                    jsonSchemaExamples: ['books'],
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['attributesToRetrieve', 'objectID', 'indexName'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Request body for retrieving records.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['requests'].includes(key)),
            ),
          )
          .annotate({ description: 'Request parameters.' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An optional status message.',
                jsonSchemaExamples: ['Index INDEX_NAME does not exist.'],
              }),
            ),
            results: Schema.Array(
              Schema.NullOr(Schema.Struct({})).annotate({
                description:
                  "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
              }),
            ).annotate({ description: 'Retrieved records.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['message', 'results'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          getVersion: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          forwardToReplicas: Schema.optionalKey(Schema.Boolean),
          body: IndexSettingsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: Schema.String.annotate({ jsonSchemaExamples: ['synonymID'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynonymHitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: Schema.String.annotate({ jsonSchemaExamples: ['synonymID'] }),
          forwardToReplicas: Schema.optionalKey(Schema.Boolean),
          type: SynonymTypeSchema,
          synonyms: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Words or phrases considered equivalent.',
              jsonSchemaExamples: [['vehicle', 'auto']],
            }),
          ),
          input: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
              jsonSchemaExamples: ['car'],
            }),
          ),
          word: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
              jsonSchemaExamples: ['car'],
            }),
          ),
          corrections: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Words to be matched in records.',
              jsonSchemaExamples: [['vehicle', 'auto']],
            }),
          ),
          placeholder: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
              jsonSchemaExamples: ['<Street>'],
            }),
          ),
          replacements: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
              jsonSchemaExamples: [['street', 'st']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema, id: IdSchema }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['taskID', 'updatedAt', 'id'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: Schema.String.annotate({ jsonSchemaExamples: ['synonymID'] }),
          forwardToReplicas: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['taskID', 'deletedAt'].includes(key)),
            ),
          )
          .annotate({ description: 'Response, taskID, and deletion timestamp.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          forwardToReplicas: Schema.optionalKey(Schema.Boolean),
          replaceExistingSynonyms: Schema.optionalKey(Schema.Boolean),
          body: SynonymHitsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          forwardToReplicas: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          query: Schema.optionalKey(QuerySchema),
          type: Schema.optionalKey(SynonymTypeSchema),
          page: Schema.optionalKey(PageSchema),
          hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchSynonymsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Keys: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            keys: Schema.Array(GetApiKeyResponseSchema).annotate({ description: 'API keys.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['keys'].includes(key))),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1Keys: t.procedure
    .input(Schema.toStandardSchemaV1(ApiKeySchema))
    .output(Schema.toStandardSchemaV1(AddApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1KeysKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetApiKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1KeysKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }),
          acl: Schema.Array(AclSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
              jsonSchemaExamples: [['search', 'addObject']],
            }),
          description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Description of an API key to help you identify this API key.',
            jsonSchemaExamples: ['Used for indexing by the CLI'],
          }),
          indexes: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
              jsonSchemaExamples: [['dev_*', 'prod_en_products']],
            }),
          maxHitsPerQuery: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
            }),
          maxQueriesPerIPPerHour: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
            }),
          queryParameters: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ).annotate({
            description:
              'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
            jsonSchemaExamples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'],
          }),
          referers: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
              jsonSchemaExamples: [['*algolia.com*']],
            }),
          validity: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
              jsonSchemaExamples: [86400],
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ key: KeyStringSchema, updatedAt: UpdatedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['key', 'updatedAt'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1KeysKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ deletedAt: DeletedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['deletedAt'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1KeysKeyRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: RuleIDSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: RuleIDSchema,
          forwardToReplicas: Schema.optionalKey(Schema.Boolean),
          conditions: Schema.optionalKey(
            Schema.Array(ConditionSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(25))
              .annotate({
                description:
                  "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
              }),
          ),
          consequence: ConsequenceSchema,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Description of the rule's purpose to help you distinguish between different rules.",
              jsonSchemaExamples: ['Display a promotional banner'],
            }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether the rule is active.',
          }),
          validity: Schema.optionalKey(
            Schema.Array(TimeRangeSchema).annotate({
              description: 'Time periods when the rule is active.',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          scope: Schema.optionalKey(Schema.String),
          condition: Schema.optionalKey(
            ConditionSchema.annotate({
              description:
                'Legacy field for a single condition. This field is maintained for backward compatibility \nwith older rules but should not be used in new implementations.\n',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: RuleIDSchema,
          forwardToReplicas: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          forwardToReplicas: Schema.optionalKey(Schema.Boolean),
          clearExistingRules: Schema.optionalKey(Schema.Boolean),
          body: Schema.Array(RuleSchema).annotate({ description: 'Rules to add or replace.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          forwardToReplicas: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          query: Schema.optionalKey(ParametersQuerySchema),
          anchoring: Schema.optionalKey(AnchoringSchema),
          context: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only return rules that match the context (exact match).',
              jsonSchemaExamples: ['mobile'],
            }),
          ),
          page: Schema.optionalKey(ParametersPageSchema),
          hitsPerPage: Schema.optionalKey(ParametersHitsPerPageSchema),
          enabled: Schema.Union([
            Schema.Boolean.annotate({
              description:
                'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
            }),
            Schema.Null,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            hits: Schema.Array(RuleSchema).annotate({
              description: 'Rules that matched the search criteria.',
            }),
            nbHits: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of rules that matched the search criteria.',
            }),
            page: Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page.' }),
            nbPages: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of pages.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['hits', 'nbHits', 'page', 'nbPages'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1DictionariesDictionaryNameBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dictionaryName: DictionaryTypeSchema,
          clearExistingDictionaryEntries: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
          }),
          requests: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({ action: DictionaryActionSchema, body: DictionaryEntrySchema }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['action', 'body'].includes(key)),
              ),
            ),
          ).annotate({ description: 'List of additions and deletions to your dictionaries.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1DictionariesDictionaryNameSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dictionaryName: DictionaryTypeSchema,
          query: QuerySchema,
          page: Schema.optionalKey(PageSchema),
          hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
          language: Schema.optionalKey(SupportedLanguageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchDictionaryEntriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1DictionariesSettings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ disableStandardEntries: StandardEntriesSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['disableStandardEntries'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1DictionariesSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ disableStandardEntries: StandardEntriesSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['disableStandardEntries'].includes(key)),
            ),
          )
          .annotate({
            description:
              'Turn on or off the built-in Algolia stop words for a specific language.\n',
          }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1DictionariesLanguages: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, LanguagesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            Schema.Null,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
          hitsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userIDs: Schema.Array(UserIdSchema).annotate({ description: 'User IDs.' }),
        }).annotate({ description: 'User ID data.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ cluster: ClusterNameSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['cluster'].includes(key)),
            ),
          )
          .annotate({ description: 'Assign userID parameters.' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ createdAt: CreatedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['createdAt'].includes(key)),
            ),
          )
          .annotate({ description: 'Response and creation timestamp.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMappingBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            cluster: ClusterNameSchema,
            users: Schema.Array(Schema.String).annotate({
              description: 'User IDs to assign.',
              jsonSchemaExamples: [['einstein', 'bohr', 'feynman']],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['cluster', 'users'].includes(key)),
            ),
          )
          .annotate({ description: 'Assign userID parameters.' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ createdAt: CreatedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['createdAt'].includes(key)),
            ),
          )
          .annotate({ description: 'Response and creation timestamp.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingTop: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topUsers: Schema.Array(Schema.Record(Schema.String, Schema.Array(UserIdSchema))).annotate(
            {
              description:
                'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
            },
          ),
        }).annotate({ description: 'User IDs and clusters.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingUserID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userID: UserIDSchema })))
    .output(Schema.toStandardSchemaV1(UserIdSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1ClustersMappingUserID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userID: UserIDSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ deletedAt: DeletedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['deletedAt'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Clusters: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topUsers: Schema.Array(ClusterNameSchema).annotate({
            description:
              'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
          }),
        }).annotate({ description: 'Clusters.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMappingSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            query: Schema.String,
            clusterName: Schema.optionalKey(ClusterNameSchema),
            page: Schema.optionalKey(PageSchema),
            hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['query', 'clusterName', 'page', 'hitsPerPage'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'OK' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hits: Schema.Array(
            Schema.Struct({
              userID: UserIDSchema,
              clusterName: ClusterNameSchema,
              nbRecords: NbRecordsSchema,
              dataSize: DataSizeSchema,
              objectID: Schema.String.annotate({
                description: 'userID of the requested user. Same as userID.',
              }),
              _highlightResult: Schema.Struct({
                userID: HighlightResultSchema,
                clusterName: HighlightResultSchema,
              }),
            }),
          ).annotate({ description: 'User objects that match the query.' }),
          nbHits: NbHitsSchema,
          page: PageSchema,
          hitsPerPage: ParametersHitsPerPageSchema,
          updatedAt: UpdatedAtSchema,
        }).annotate({ description: 'userIDs data.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingPending: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ getClusters: Schema.optionalKey(Schema.Boolean) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            pending: Schema.Boolean.annotate({
              description:
                'Whether there are clusters undergoing migration, creation, or deletion.',
            }),
            clusters: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
                description: 'Cluster pending mapping state: migrating, creating, deleting.\n',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['pending', 'clusters'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1SecuritySources: t.procedure.output(Schema.toStandardSchemaV1(SourcesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put1SecuritySources: t.procedure
    .input(Schema.toStandardSchemaV1(SourcesSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ updatedAt: UpdatedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['updatedAt'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1SecuritySourcesAppend: t.procedure
    .input(Schema.toStandardSchemaV1(SourceSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ createdAt: CreatedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['createdAt'].includes(key)),
            ),
          )
          .annotate({ description: 'Response and creation timestamp.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1SecuritySourcesSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.1/32'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ deletedAt: DeletedAtSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['deletedAt'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Logs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          length: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          indexName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          type: Schema.optionalKey(LogTypeSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            logs: Schema.Array(
              Schema.Struct({
                cid: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
                    jsonSchemaExamples: ['MyAppl-1tMcE-a7BqLm2Pd0Z'],
                  }),
                ),
                timestamp: Schema.String.annotate({
                  description: 'Date and time of the API request, in RFC 3339 format.',
                  jsonSchemaExamples: ['2023-03-08T12:34:56Z'],
                }),
                method: Schema.String.annotate({
                  description: 'HTTP method of the request.',
                  jsonSchemaExamples: ['GET'],
                }),
                answer_code: Schema.String.annotate({
                  description: 'HTTP status code of the response.',
                  jsonSchemaExamples: ['200'],
                }),
                query_body: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({
                  description: 'Request body.',
                  jsonSchemaExamples: [
                    '{\\n \\"requests\\": [\\n  {\\n   \\"indexName\\": \\"best_buy\\",\\n   \\"params\\": \\"query=&hitsPerPage=10&page=0&attributesToRetrieve=*&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&getRankingInfo=1&facets=%5B%22brand%22%2C%22categories%22%2C%22free_shipping%22%2C%22type%22%5D&tagFilters=\\"\\n  }\\n ]\\n}\\n',
                  ],
                }),
                answer: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({
                  description: 'Response body.',
                  jsonSchemaExamples: [
                    '\'n{\\n "results": [\\n  {\\n   "hits": [\\n    {\\n     "name": "Amazon - Fire TV Stick",\\n     "description": "Amazon Fire TV Stick connects to your TV\'s HDMI port. Just grab and go to enjoy Netflix, Prime Instant Video, Hulu Plus, YouTube.com, music, and much more.",\\n     "brand": "Amazon",\\n     "categories": [\\n      "TV & Home Theater",\\n      "Streaming Media Players"\\n     ],\\n     "hierarchicalCategories": {\\n      "lvl0": "TV & Home Theater",\\n      "lvl1": "TV & Home Theater > Streaming Media Players"\\n     },\\n     "type": "Streaming media player",\\n     "price": 39.99,\\n     "price_range": "1 }\\n   ]\\n  }\\n ]\\n}\'\n',
                  ],
                }),
                url: Schema.String.annotate({
                  description: 'URL of the API endpoint.',
                  jsonSchemaExamples: ['/1/indexes'],
                }),
                ip: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                  ),
                ).annotate({
                  description: 'IP address of the client that performed the request.',
                  jsonSchemaExamples: ['93.184.216.34'],
                }),
                query_headers: Schema.String.annotate({
                  description: 'Request headers (API keys are obfuscated).',
                  jsonSchemaExamples: [
                    'User-Agent: curl/7.24.0 (x86_64-apple-darwin12.0) libcurl/7.24.0 OpenSSL/0.9.8x zlib/1.2.5\\nHost: example.com\\nAccept: */*\\nContent-Type: application/json; charset=utf-8\\nX-Algolia-API-Key: 20f***************************\\nX-Algolia-Application-Id: MyApplicationID\\n',
                  ],
                }),
                sha1: Schema.String.annotate({
                  description: 'SHA1 signature of the log entry.',
                  jsonSchemaExamples: ['26c53bd7e38ca71f4741b71994cd94a600b7ac68'],
                }),
                nb_api_calls: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Number of API requests.',
                    jsonSchemaExamples: ['1'],
                  }),
                ),
                processing_time_ms: Schema.String.annotate({
                  description:
                    "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
                  jsonSchemaExamples: ['2'],
                }),
                index: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Index targeted by the query.',
                    jsonSchemaExamples: ['products'],
                  }),
                ),
                query_params: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Query parameters sent with the request.',
                    jsonSchemaExamples: ['query=georgia&attributesToRetrieve=name,city,country'],
                  }),
                ),
                query_nb_hits: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Number of search results (hits) returned for the query.',
                    jsonSchemaExamples: ['1'],
                  }),
                ),
                inner_queries: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      index_name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Index targeted by the query.',
                          jsonSchemaExamples: ['products'],
                        }),
                      ),
                      user_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'A user identifier.',
                          jsonSchemaExamples: ['93.189.166.128'],
                        }),
                      ),
                      query_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Unique query identifier.',
                          jsonSchemaExamples: ['96f59a3145dd9bd8963dc223950507c8'],
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Queries performed for the given request.' }),
                ),
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['logs'].includes(key))),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1TaskTaskID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1506303845001] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTaskResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameTaskTaskID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          taskID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1506303845001] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTaskResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameOperation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          operation: OperationTypeSchema,
          destination: IndexNameSchema,
          scope: Schema.optionalKey(
            Schema.Array(ScopeTypeSchema).annotate({
              description:
                '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedAtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Indexes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            Schema.Null,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
          hitsPerPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListIndicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

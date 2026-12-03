import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutocompleteResultSchema,
  CollectionSchema,
  ContactsActionSchema,
  NavigationEntrySchema,
  NavigationSettingsEntrySchema,
  OCSMetaSchema,
  ProfileDataSchema,
  ReferenceProviderSchema,
  ReferenceSchema,
  TaskProcessingTaskSchema,
  TaskProcessingTaskTypeSchema,
  TeamResourceSchema,
  TeamWithResourcesSchema,
  TextProcessingTaskSchema,
  TextToImageTaskSchema,
  UnifiedSearchProviderSchema,
  UnifiedSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpCoreGetapppassword: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ apppassword: 'string' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCoreApppassword: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCoreApppasswordRotate: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ apppassword: 'string' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCoreApppasswordConfirm: t.procedure
    .input(
      type({
        password: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The password of the user'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            lastLogin: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreGetapppasswordOnetime: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            apppassword: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreAutocompleteGet: t.procedure
    .input(
      type({
        search: 'string',
        'itemType?': 'string | null',
        'itemId?': 'string | null',
        'sorter?': 'string | null',
        'shareTypes[]?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        ).array(),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(AutocompleteResultSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      type({
        collectionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      type({
        collectionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        collectionName: type('string').describe('New name'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      type({
        collectionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        resourceType: type('string').describe('Name of the resource'),
        resourceId: type('string').describe('ID of the resource'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      type({
        collectionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        resourceType: 'string',
        resourceId: 'string',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCollaborationResourcesCollectionsSearchFilter: t.procedure
    .input(type({ filter: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(CollectionSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCollaborationResourcesResourceTypeResourceId: t.procedure
    .input(type({ resourceType: 'string', resourceId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(CollectionSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceId: t.procedure
    .input(
      type({
        baseResourceType: 'string',
        baseResourceId: 'string',
        name: type('string').describe('Name of the collection'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpHovercardV1UserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            userId: 'string',
            displayName: 'string',
            actions: type(ContactsActionSchema).array(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreNavigationApps: t.procedure
    .input(type({ 'absolute?': 'boolean' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(NavigationEntrySchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreNavigationSettings: t.procedure
    .input(type({ 'absolute?': 'boolean' }))
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type(NavigationSettingsEntrySchema).array() }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudCapabilities: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            version: type({
              major: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              minor: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              micro: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              string: 'string',
              edition: 'string',
              extendedSupport: 'boolean',
            }),
            capabilities: type({ '[string]': type({}) }),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpProfileTargetUserId: t.procedure
    .input(type({ targetUserId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ProfileDataSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpProfileTargetUserId: t.procedure
    .input(
      type({
        targetUserId: 'string',
        paramId: type('string').describe('ID of the parameter'),
        visibility: type('string').describe('New visibility'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesExtract: t.procedure
    .input(
      type({
        text: type('string').describe('Text to extract from'),
        'resolve?': type('boolean').describe('Resolve the references'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum amount of references to extract'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesExtractPublic: t.procedure
    .input(
      type({
        text: type('string').describe('Text to extract from'),
        sharingToken: type('string').describe('Token of the public share'),
        'resolve?': type('boolean').describe('Resolve the references'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum amount of references to extract, limited to 15'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpReferencesResolve: t.procedure
    .input(type({ reference: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesResolve: t.procedure
    .input(
      type({
        references: type('string[]').describe('References to resolve'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum amount of references to resolve'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpReferencesResolvePublic: t.procedure
    .input(type({ reference: 'string', sharingToken: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesResolvePublic: t.procedure
    .input(
      type({
        references: type('string[]').describe('References to resolve'),
        sharingToken: type('string').describe('Token of the public share'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum amount of references to resolve, limited to 15'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpReferencesProviders: t.procedure
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ReferenceProviderSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpReferencesProviderProviderId: t.procedure
    .input(
      type({
        providerId: 'string',
        'timestamp?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Timestamp of the last usage'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ success: 'boolean' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasktypes: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ types: type({ '[string]': TaskProcessingTaskTypeSchema }) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingSchedule: t.procedure
    .input(
      type({
        input: type({ '[string]': type({}) }).describe("Task's input parameters"),
        type: type('string').describe('Type of the task'),
        appId: type('string').describe('ID of the app that will execute the task'),
        'customId?': type('string').describe('An arbitrary identifier for the task'),
        'webhookUri?': type('string | null').describe('URI to be requested when the task finishes'),
        'webhookMethod?': type('string | null').describe(
          'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
        ),
        'includeWatermark?': type('boolean').describe(
          'Whether to include a watermark in the output file or not',
        ),
        'preferStreaming?': type('boolean').describe(
          'Whether to prefer getting a progressive output from the provider or not',
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTaskId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpTaskprocessingTaskId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksAppAppId: t.procedure
    .input(type({ appId: 'string', 'customId?': 'string | null' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ tasks: type(TaskProcessingTaskSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasks: t.procedure
    .input(type({ 'taskType?': 'string | null', 'customId?': 'string | null' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ tasks: type(TaskProcessingTaskSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksTaskIdFileFileId: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksTaskIdCancel: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksTaskIdQueuePosition: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTeamsTeamIdResources: t.procedure
    .input(type({ teamId: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ resources: type(TeamResourceSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTeamsResourcesProviderIdResourceId: t.procedure
    .input(type({ providerId: 'string', resourceId: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ teams: type(TeamWithResourcesSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTextprocessingTasktypes: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            types: type(type({ id: 'string', name: 'string', description: 'string' })).array(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTextprocessingSchedule: t.procedure
    .input(
      type({
        input: type('string').describe('Input text'),
        type: type('string').describe('Type of the task'),
        appId: type('string').describe('ID of the app that will execute the task'),
        'identifier?': type('string').describe('An arbitrary identifier for the task'),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextProcessingTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTextprocessingTaskId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextProcessingTaskSchema }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpTextprocessingTaskId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextProcessingTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTextprocessingTasksAppAppId: t.procedure
    .input(type({ appId: 'string', 'identifier?': 'string | null' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ tasks: type(TextProcessingTaskSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageIsAvailable: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ isAvailable: 'boolean' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpText2imageSchedule: t.procedure
    .input(
      type({
        input: type('string').describe('Input text'),
        appId: type('string').describe('ID of the app that will execute the task'),
        'identifier?': type('string').describe('An arbitrary identifier for the task'),
        'numberOfImages?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of images to generate'),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextToImageTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageTaskId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextToImageTaskSchema }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpText2imageTaskId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextToImageTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageTaskIdImageIndex: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageTasksAppAppId: t.procedure
    .input(type({ appId: 'string', 'identifier?': 'string | null' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ tasks: type(TextToImageTaskSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTranslationLanguages: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            languages: type(
              type({ from: 'string', fromLabel: 'string', to: 'string', toLabel: 'string' }),
            ).array(),
            languageDetection: 'boolean',
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTranslationTranslate: t.procedure
    .input(
      type({
        text: type('string').describe('Text to be translated'),
        'fromLanguage?': type('string | null').describe('Language to translate from'),
        toLanguage: type('string').describe('Language to translate to'),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ text: 'string', from: 'string | null' }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSearchProviders: t.procedure
    .input(type({ 'from?': 'string' }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(UnifiedSearchProviderSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSearchProvidersProviderIdSearch: t.procedure
    .input(
      type({
        providerId: 'string',
        'term?': 'string',
        'sortOrder?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'cursor?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        ).or('null'),
        'from?': 'string',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksConsumerTasktypes: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ types: type({ '[string]': TaskProcessingTaskTypeSchema }) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksConsumerSchedule: t.procedure
    .input(
      type({
        input: type({ '[string]': type({}) }).describe("Task's input parameters"),
        type: type('string').describe('Type of the task'),
        appId: type('string').describe('ID of the app that will execute the task'),
        'customId?': type('string').describe('An arbitrary identifier for the task'),
        'webhookUri?': type('string | null').describe('URI to be requested when the task finishes'),
        'webhookMethod?': type('string | null').describe(
          'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
        ),
        'includeWatermark?': type('boolean').describe(
          'Whether to include a watermark in the output file or not',
        ),
        'preferStreaming?': type('boolean').describe(
          'Whether to prefer getting a progressive output from the provider or not',
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksConsumerTaskId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpTaskprocessingTasksConsumerTaskId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileId: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdFile: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            fileId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdProgress: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        progress: type('number').describe('The progress'),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdResult: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'output?': type(type({ '[string]': type({}) }))
          .or('null')
          .describe('The resulting task output, files are represented by their IDs'),
        'errorMessage?': type('string | null').describe('An error message if the task failed'),
        'userFacingErrorMessage?': type('string | null').describe(
          'An error message that will be shown to the user',
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResult: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        output: type({ '[string]': type({}) }).describe(
          'The intermediate task output, files are represented by their IDs',
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancel: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksProviderNext: t.procedure
    .input(type({ 'providerIds[]': 'string[]', 'taskTypeIds[]': 'string[]' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ task: TaskProcessingTaskSchema, provider: type({ name: 'string' }) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksProviderNextBatch: t.procedure
    .input(
      type({
        'providerIds[]': 'string[]',
        'taskTypeIds[]': 'string[]',
        'numberOfTasks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            tasks: type(type({ task: TaskProcessingTaskSchema, provider: 'string' })).array(),
            has_more: 'boolean',
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingQueueStats: t.procedure
    .input(type({ 'taskTypeIds[]?': 'string[]' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            scheduled_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            running_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTwofactorState: t.procedure
    .input(type({ user: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'boolean' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTwofactorEnable: t.procedure
    .input(
      type({
        user: type('string').describe('system user identifier'),
        'providers?': type('string[]').describe('collection of TFA provider ids'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'boolean' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTwofactorDisable: t.procedure
    .input(
      type({
        user: type('string').describe('system user identifier'),
        'providers?': type('string[]').describe('collection of TFA provider ids'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'boolean' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

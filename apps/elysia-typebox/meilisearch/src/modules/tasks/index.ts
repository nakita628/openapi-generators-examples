import { Elysia } from 'elysia'
import {
  AllTasksSchema,
  AttributePatternsSchema,
  ChatSearchParamsSchema,
  ChatSettingsSchema,
  CodeSchema,
  DetailsViewSchema,
  DistributionShiftSchema,
  EmbedderSourceSchema,
  ErrorTypeSchema,
  FacetValuesSortSchema,
  FacetingSettingsSchema,
  FilterFeaturesSchema,
  FilterableAttributesFeaturesSchema,
  FilterableAttributesPatternsSchema,
  FilterableAttributesRuleSchema,
  HybridQuerySchema,
  IndexSwapSchema,
  KindSchema,
  LocaleSchema,
  LocalizedAttributesRuleViewSchema,
  MatchingStrategySchema,
  MinWordSizeTyposSettingSchema,
  OverridePoolingSchema,
  PaginationSettingsSchema,
  PrefixSearchSettingsSchema,
  RankingScoreThresholdSchema,
  ResponseErrorSchema,
  SettingEmbeddingSettingsSchema,
  SettingsUncheckedSchema,
  StatusSchema,
  SubEmbeddingSettingsSchema,
  SummarizedTaskViewSchema,
  TaskViewSchema,
  TypoSettingsSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    AllTasks: AllTasksSchema,
    AttributePatterns: AttributePatternsSchema,
    ChatSearchParams: ChatSearchParamsSchema,
    ChatSettings: ChatSettingsSchema,
    Code: CodeSchema,
    DetailsView: DetailsViewSchema,
    DistributionShift: DistributionShiftSchema,
    EmbedderSource: EmbedderSourceSchema,
    ErrorType: ErrorTypeSchema,
    FacetValuesSort: FacetValuesSortSchema,
    FacetingSettings: FacetingSettingsSchema,
    FilterFeatures: FilterFeaturesSchema,
    FilterableAttributesFeatures: FilterableAttributesFeaturesSchema,
    FilterableAttributesPatterns: FilterableAttributesPatternsSchema,
    FilterableAttributesRule: FilterableAttributesRuleSchema,
    HybridQuery: HybridQuerySchema,
    IndexSwap: IndexSwapSchema,
    Kind: KindSchema,
    Locale: LocaleSchema,
    LocalizedAttributesRuleView: LocalizedAttributesRuleViewSchema,
    MatchingStrategy: MatchingStrategySchema,
    MinWordSizeTyposSetting: MinWordSizeTyposSettingSchema,
    OverridePooling: OverridePoolingSchema,
    PaginationSettings: PaginationSettingsSchema,
    PrefixSearchSettings: PrefixSearchSettingsSchema,
    RankingScoreThreshold: RankingScoreThresholdSchema,
    ResponseError: ResponseErrorSchema,
    SettingEmbeddingSettings: SettingEmbeddingSettingsSchema,
    SettingsUnchecked: SettingsUncheckedSchema,
    Status: StatusSchema,
    SubEmbeddingSettings: SubEmbeddingSettingsSchema,
    SummarizedTaskView: SummarizedTaskViewSchema,
    TaskView: TaskViewSchema,
    TypoSettings: TypoSettingsSchema,
  })
  .get('/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.get_tasksQuery,
    response: { 200: 'AllTasks', 401: 'ResponseError' },
    detail: {
      tags: ['Tasks'],
      summary: 'Get all tasks',
      description:
        'Get all [tasks](https://docs.meilisearch.com/learn/advanced/asynchronous_operations.html)',
      operationId: 'get_tasks',
      security: [{ Bearer: ['tasks.get', 'tasks.*', '*'] }],
    },
  })
  .delete('/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.delete_tasksQuery,
    response: {
      200: 'SummarizedTaskView',
      400: 'ResponseError',
      401: 'ResponseError',
      404: 'ResponseError',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Delete tasks',
      description:
        'Delete [tasks](https://docs.meilisearch.com/learn/advanced/asynchronous_operations.html) on filter',
      operationId: 'delete_tasks',
      security: [{ Bearer: ['tasks.delete', 'tasks.*', '*'] }],
    },
  })
  .post('/tasks/cancel', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.cancel_tasksQuery,
    response: {
      200: 'SummarizedTaskView',
      400: 'ResponseError',
      401: 'ResponseError',
      404: 'ResponseError',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Cancel tasks',
      description:
        'Cancel enqueued and/or processing [tasks](https://www.meilisearch.com/docs/learn/async/asynchronous_operations)',
      operationId: 'cancel_tasks',
      security: [{ Bearer: ['tasks.cancel', 'tasks.*', '*'] }],
    },
  })
  .get('/tasks/:taskUid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.get_taskParams,
    response: { 200: 'TaskView', 401: 'ResponseError', 404: 'ResponseError' },
    detail: {
      tags: ['Tasks'],
      summary: 'Get a task',
      description:
        'Get a [task](https://www.meilisearch.com/docs/learn/async/asynchronous_operations)',
      operationId: 'get_task',
      security: [{ Bearer: ['tasks.get', 'tasks.*', '*'] }],
    },
  })

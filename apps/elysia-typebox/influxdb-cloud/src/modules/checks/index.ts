import { Elysia, t } from 'elysia'
import {
  BuilderAggregateFunctionTypeSchema,
  BuilderConfigSchema,
  BuilderFunctionsTypeSchema,
  BuilderTagsTypeSchema,
  CheckSchema,
  CheckBaseSchema,
  CheckDiscriminatorSchema,
  CheckPatchSchema,
  CheckStatusLevelSchema,
  ChecksSchema,
  CustomCheckSchema,
  DashboardQuerySchema,
  DeadmanCheckSchema,
  ErrorSchema,
  FluxResponseSchema,
  GreaterThresholdSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LesserThresholdSchema,
  LinkSchema,
  LinksSchema,
  PostCheckSchema,
  QueryEditModeSchema,
  RangeThresholdSchema,
  TaskStatusTypeSchema,
  ThresholdSchema,
  ThresholdBaseSchema,
  ThresholdCheckSchema,
} from '../../components/schemas'
import { ChecksModel } from './model'

export const checks = new Elysia()
  .model({
    BuilderAggregateFunctionType: BuilderAggregateFunctionTypeSchema,
    BuilderConfig: BuilderConfigSchema,
    BuilderFunctionsType: BuilderFunctionsTypeSchema,
    BuilderTagsType: BuilderTagsTypeSchema,
    Check: CheckSchema,
    CheckBase: CheckBaseSchema,
    CheckDiscriminator: CheckDiscriminatorSchema,
    CheckPatch: CheckPatchSchema,
    CheckStatusLevel: CheckStatusLevelSchema,
    Checks: ChecksSchema,
    CustomCheck: CustomCheckSchema,
    DashboardQuery: DashboardQuerySchema,
    DeadmanCheck: DeadmanCheckSchema,
    Error: ErrorSchema,
    FluxResponse: FluxResponseSchema,
    GreaterThreshold: GreaterThresholdSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    LesserThreshold: LesserThresholdSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    PostCheck: PostCheckSchema,
    QueryEditMode: QueryEditModeSchema,
    RangeThreshold: RangeThresholdSchema,
    TaskStatusType: TaskStatusTypeSchema,
    Threshold: ThresholdSchema,
    ThresholdBase: ThresholdBaseSchema,
    ThresholdCheck: ThresholdCheckSchema,
  })
  .get('/checks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ChecksModel.GetChecksQuery,
    headers: ChecksModel.GetChecksHeaders,
    response: { 200: 'Checks', default: 'Error' },
    detail: { tags: ['Checks'], summary: 'List all checks', operationId: 'GetChecks' },
  })
  .post('/checks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PostCheck',
    response: { 201: 'Check', default: 'Error' },
    detail: { tags: ['Checks'], summary: 'Add new check', operationId: 'CreateCheck' },
  })
  .get('/checks/:checkID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChecksModel.GetChecksIDParams,
    headers: ChecksModel.GetChecksIDHeaders,
    response: { 200: 'Check', default: 'Error' },
    detail: { tags: ['Checks'], summary: 'Retrieve a check', operationId: 'GetChecksID' },
  })
  .put('/checks/:checkID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChecksModel.PutChecksIDParams,
    headers: ChecksModel.PutChecksIDHeaders,
    body: 'Check',
    response: { 200: 'Check', 404: 'Error', default: 'Error' },
    detail: { tags: ['Checks'], summary: 'Update a check', operationId: 'PutChecksID' },
  })
  .delete('/checks/:checkID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChecksModel.DeleteChecksIDParams,
    headers: ChecksModel.DeleteChecksIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: { tags: ['Checks'], summary: 'Delete a check', operationId: 'DeleteChecksID' },
  })
  .patch('/checks/:checkID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChecksModel.PatchChecksIDParams,
    headers: ChecksModel.PatchChecksIDHeaders,
    body: 'CheckPatch',
    response: { 200: 'Check', 404: 'Error', default: 'Error' },
    detail: { tags: ['Checks'], summary: 'Update a check', operationId: 'PatchChecksID' },
  })
  .get('/checks/:checkID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChecksModel.GetChecksIDLabelsParams,
    headers: ChecksModel.GetChecksIDLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: {
      tags: ['Checks'],
      summary: 'List all labels for a check',
      operationId: 'GetChecksIDLabels',
    },
  })
  .post('/checks/:checkID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChecksModel.PostChecksIDLabelsParams,
    headers: ChecksModel.PostChecksIDLabelsHeaders,
    body: 'LabelMapping',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: {
      tags: ['Checks'],
      summary: 'Add a label to a check',
      operationId: 'PostChecksIDLabels',
    },
  })
  .delete('/checks/:checkID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChecksModel.DeleteChecksIDLabelsIDParams,
    headers: ChecksModel.DeleteChecksIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Checks'],
      summary: 'Delete label from a check',
      operationId: 'DeleteChecksIDLabelsID',
    },
  })
  .get('/checks/:checkID/query', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChecksModel.GetChecksIDQueryParams,
    headers: ChecksModel.GetChecksIDQueryHeaders,
    response: { 200: 'FluxResponse', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Checks'],
      summary: 'Retrieve a check query',
      operationId: 'GetChecksIDQuery',
    },
  })

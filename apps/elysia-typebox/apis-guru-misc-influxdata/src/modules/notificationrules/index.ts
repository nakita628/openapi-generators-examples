import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  FluxResponseSchema,
  HTTPNotificationRuleSchema,
  HTTPNotificationRuleBaseSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
  NotificationRuleSchema,
  NotificationRuleBaseSchema,
  NotificationRuleDiscriminatorSchema,
  NotificationRuleUpdateSchema,
  NotificationRulesSchema,
  PagerDutyNotificationRuleSchema,
  PagerDutyNotificationRuleBaseSchema,
  PostNotificationRuleSchema,
  RuleStatusLevelSchema,
  SMTPNotificationRuleSchema,
  SMTPNotificationRuleBaseSchema,
  SlackNotificationRuleSchema,
  SlackNotificationRuleBaseSchema,
  StatusRuleSchema,
  TagRuleSchema,
  TaskStatusTypeSchema,
  TelegramNotificationRuleSchema,
  TelegramNotificationRuleBaseSchema,
} from '../../components/schemas'
import { NotificationrulesModel } from './model'

export const notificationrules = new Elysia()
  .model({
    Error: ErrorSchema,
    FluxResponse: FluxResponseSchema,
    HTTPNotificationRule: HTTPNotificationRuleSchema,
    HTTPNotificationRuleBase: HTTPNotificationRuleBaseSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    NotificationRule: NotificationRuleSchema,
    NotificationRuleBase: NotificationRuleBaseSchema,
    NotificationRuleDiscriminator: NotificationRuleDiscriminatorSchema,
    NotificationRuleUpdate: NotificationRuleUpdateSchema,
    NotificationRules: NotificationRulesSchema,
    PagerDutyNotificationRule: PagerDutyNotificationRuleSchema,
    PagerDutyNotificationRuleBase: PagerDutyNotificationRuleBaseSchema,
    PostNotificationRule: PostNotificationRuleSchema,
    RuleStatusLevel: RuleStatusLevelSchema,
    SMTPNotificationRule: SMTPNotificationRuleSchema,
    SMTPNotificationRuleBase: SMTPNotificationRuleBaseSchema,
    SlackNotificationRule: SlackNotificationRuleSchema,
    SlackNotificationRuleBase: SlackNotificationRuleBaseSchema,
    StatusRule: StatusRuleSchema,
    TagRule: TagRuleSchema,
    TaskStatusType: TaskStatusTypeSchema,
    TelegramNotificationRule: TelegramNotificationRuleSchema,
    TelegramNotificationRuleBase: TelegramNotificationRuleBaseSchema,
  })
  .get('/notificationRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationrulesModel.GetNotificationRulesQuery,
    headers: NotificationrulesModel.GetNotificationRulesHeaders,
    response: { 200: 'NotificationRules', default: 'Error' },
    detail: {
      tags: ['NotificationRules'],
      summary: 'List all notification rules',
      operationId: 'GetNotificationRules',
    },
  })
  .post('/notificationRules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PostNotificationRule',
    response: { 201: 'NotificationRule', default: 'Error' },
    detail: {
      tags: ['NotificationRules'],
      summary: 'Add a notification rule',
      operationId: 'CreateNotificationRule',
    },
  })
  .get('/notificationRules/:ruleID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationrulesModel.GetNotificationRulesIDParams,
    headers: NotificationrulesModel.GetNotificationRulesIDHeaders,
    response: { 200: 'NotificationRule', default: 'Error' },
    detail: {
      tags: ['NotificationRules'],
      summary: 'Retrieve a notification rule',
      operationId: 'GetNotificationRulesID',
    },
  })
  .put('/notificationRules/:ruleID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: NotificationrulesModel.PutNotificationRulesIDParams,
    headers: NotificationrulesModel.PutNotificationRulesIDHeaders,
    body: 'NotificationRule',
    response: { 200: 'NotificationRule', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      operationId: 'PutNotificationRulesID',
    },
  })
  .delete('/notificationRules/:ruleID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationrulesModel.DeleteNotificationRulesIDParams,
    headers: NotificationrulesModel.DeleteNotificationRulesIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['NotificationRules'],
      summary: 'Delete a notification rule',
      operationId: 'DeleteNotificationRulesID',
    },
  })
  .patch('/notificationRules/:ruleID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: NotificationrulesModel.PatchNotificationRulesIDParams,
    headers: NotificationrulesModel.PatchNotificationRulesIDHeaders,
    body: 'NotificationRuleUpdate',
    response: { 200: 'NotificationRule', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      operationId: 'PatchNotificationRulesID',
    },
  })
  .get('/notificationRules/:ruleID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationrulesModel.GetNotificationRulesIDLabelsParams,
    headers: NotificationrulesModel.GetNotificationRulesIDLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: {
      tags: ['NotificationRules'],
      summary: 'List all labels for a notification rule',
      operationId: 'GetNotificationRulesIDLabels',
    },
  })
  .post('/notificationRules/:ruleID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: NotificationrulesModel.PostNotificationRuleIDLabelsParams,
    headers: NotificationrulesModel.PostNotificationRuleIDLabelsHeaders,
    body: 'LabelMapping',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: {
      tags: ['NotificationRules'],
      summary: 'Add a label to a notification rule',
      operationId: 'PostNotificationRuleIDLabels',
    },
  })
  .delete('/notificationRules/:ruleID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationrulesModel.DeleteNotificationRulesIDLabelsIDParams,
    headers: NotificationrulesModel.DeleteNotificationRulesIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['NotificationRules'],
      summary: 'Delete label from a notification rule',
      operationId: 'DeleteNotificationRulesIDLabelsID',
    },
  })
  .get('/notificationRules/:ruleID/query', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationrulesModel.GetNotificationRulesIDQueryParams,
    headers: NotificationrulesModel.GetNotificationRulesIDQueryHeaders,
    response: { 200: 'FluxResponse', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Rules'],
      summary: 'Retrieve a notification rule query',
      operationId: 'GetNotificationRulesIDQuery',
    },
  })

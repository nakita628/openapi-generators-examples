import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  LogicalResourceIdSchema,
  MonitoringTimeInMinutesSchema,
  ParameterSchema,
  ParameterKeySchema,
  ParameterValueSchema,
  ResourceIdentifierPropertiesSchema,
  ResourceIdentifierPropertyValueSchema,
  ResourceToImportSchema,
  ResourceTypeSchema,
  RollbackTriggerSchema,
  RollbackTriggersSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TypeSchema,
  UsePreviousValueSchema,
} from '../../components/schemas'
import { ActionCreatechangesetModel } from './model'

export const actionCreatechangeset = new Elysia()
  .model({
    Arn: ArnSchema,
    LogicalResourceId: LogicalResourceIdSchema,
    MonitoringTimeInMinutes: MonitoringTimeInMinutesSchema,
    Parameter: ParameterSchema,
    ParameterKey: ParameterKeySchema,
    ParameterValue: ParameterValueSchema,
    ResourceIdentifierProperties: ResourceIdentifierPropertiesSchema,
    ResourceIdentifierPropertyValue: ResourceIdentifierPropertyValueSchema,
    ResourceToImport: ResourceToImportSchema,
    ResourceType: ResourceTypeSchema,
    RollbackTrigger: RollbackTriggerSchema,
    RollbackTriggers: RollbackTriggersSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Type: TypeSchema,
    UsePreviousValue: UsePreviousValueSchema,
  })
  .get('/#Action=CreateChangeSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatechangesetModel.GET_CreateChangeSetQuery,
    headers: ActionCreatechangesetModel.GET_CreateChangeSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack.</p> <p>To create a change set for a stack that doesn't exist, for the <code>ChangeSetType</code> parameter, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code> for the <code>ChangeSetType</code> parameter. To create a change set for an import operation, specify <code>IMPORT</code> for the <code>ChangeSetType</code> parameter. After the <code>CreateChangeSet</code> call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the <a>DescribeChangeSet</a> action.</p> <p>When you are satisfied with the changes the change set will make, execute the change set by using the <a>ExecuteChangeSet</a> action. CloudFormation doesn't make changes until you execute the change set.</p> <p>To create a change set for the entire stack hierarchy, set <code>IncludeNestedStacks</code> to <code>True</code>.</p>",
      operationId: 'GET_CreateChangeSet',
    },
  })
  .post('/#Action=CreateChangeSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatechangesetModel.POST_CreateChangeSetQuery,
    headers: ActionCreatechangesetModel.POST_CreateChangeSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack.</p> <p>To create a change set for a stack that doesn't exist, for the <code>ChangeSetType</code> parameter, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code> for the <code>ChangeSetType</code> parameter. To create a change set for an import operation, specify <code>IMPORT</code> for the <code>ChangeSetType</code> parameter. After the <code>CreateChangeSet</code> call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the <a>DescribeChangeSet</a> action.</p> <p>When you are satisfied with the changes the change set will make, execute the change set by using the <a>ExecuteChangeSet</a> action. CloudFormation doesn't make changes until you execute the change set.</p> <p>To create a change set for the entire stack hierarchy, set <code>IncludeNestedStacks</code> to <code>True</code>.</p>",
      operationId: 'POST_CreateChangeSet',
    },
  })

import { Elysia, t } from 'elysia'
import {
  ArrayFieldSchemaSchema,
  BatchInputCallbackCompletionBatchRequestSchema,
  BooleanFieldSchemaSchema,
  CallbackCompletionBatchRequestSchema,
  CallbackCompletionRequestSchema,
  CollectionResponsePublicActionDefinitionForwardPagingSchema,
  CollectionResponsePublicActionFunctionIdentifierNoPagingSchema,
  CollectionResponsePublicActionRevisionForwardPagingSchema,
  DoubleFieldSchemaSchema,
  FieldTypeDefinitionSchema,
  ForwardPagingSchema,
  IntegerFieldSchemaSchema,
  LongFieldSchemaSchema,
  NextPageSchema,
  ObjectFieldSchemaSchema,
  OptionSchema,
  OutputFieldDefinitionSchema,
  PublicActionDefinitionSchema,
  PublicActionDefinitionEggSchema,
  PublicActionDefinitionPatchSchema,
  PublicActionDefinitionRequiresObjectRequestSchema,
  PublicActionDefinitionRequiresObjectResponseSchema,
  PublicActionFunctionSchema,
  PublicActionFunctionIdentifierSchema,
  PublicActionLabelsSchema,
  PublicActionRevisionSchema,
  PublicConditionalSingleFieldDependencySchema,
  PublicExecutionTranslationRuleSchema,
  PublicFieldTypeDefinitionSchema,
  PublicInputFieldDefinitionSchema,
  PublicObjectRequestOptionsSchema,
  PublicOptionSchema,
  PublicSingleFieldDependencySchema,
  StringFieldSchemaSchema,
  UnknownFieldSchemaSchema,
} from '../../components/schemas'
import { AutomationModel } from './model'

export const automation = new Elysia()
  .model({
    ArrayFieldSchema: ArrayFieldSchemaSchema,
    BatchInputCallbackCompletionBatchRequest: BatchInputCallbackCompletionBatchRequestSchema,
    BooleanFieldSchema: BooleanFieldSchemaSchema,
    CallbackCompletionBatchRequest: CallbackCompletionBatchRequestSchema,
    CallbackCompletionRequest: CallbackCompletionRequestSchema,
    CollectionResponsePublicActionDefinitionForwardPaging:
      CollectionResponsePublicActionDefinitionForwardPagingSchema,
    CollectionResponsePublicActionFunctionIdentifierNoPaging:
      CollectionResponsePublicActionFunctionIdentifierNoPagingSchema,
    CollectionResponsePublicActionRevisionForwardPaging:
      CollectionResponsePublicActionRevisionForwardPagingSchema,
    DoubleFieldSchema: DoubleFieldSchemaSchema,
    FieldTypeDefinition: FieldTypeDefinitionSchema,
    ForwardPaging: ForwardPagingSchema,
    IntegerFieldSchema: IntegerFieldSchemaSchema,
    LongFieldSchema: LongFieldSchemaSchema,
    NextPage: NextPageSchema,
    ObjectFieldSchema: ObjectFieldSchemaSchema,
    Option: OptionSchema,
    OutputFieldDefinition: OutputFieldDefinitionSchema,
    PublicActionDefinition: PublicActionDefinitionSchema,
    PublicActionDefinitionEgg: PublicActionDefinitionEggSchema,
    PublicActionDefinitionPatch: PublicActionDefinitionPatchSchema,
    PublicActionDefinitionRequiresObjectRequest: PublicActionDefinitionRequiresObjectRequestSchema,
    PublicActionDefinitionRequiresObjectResponse:
      PublicActionDefinitionRequiresObjectResponseSchema,
    PublicActionFunction: PublicActionFunctionSchema,
    PublicActionFunctionIdentifier: PublicActionFunctionIdentifierSchema,
    PublicActionLabels: PublicActionLabelsSchema,
    PublicActionRevision: PublicActionRevisionSchema,
    PublicConditionalSingleFieldDependency: PublicConditionalSingleFieldDependencySchema,
    PublicExecutionTranslationRule: PublicExecutionTranslationRuleSchema,
    PublicFieldTypeDefinition: PublicFieldTypeDefinitionSchema,
    PublicInputFieldDefinition: PublicInputFieldDefinitionSchema,
    PublicObjectRequestOptions: PublicObjectRequestOptionsSchema,
    PublicOption: PublicOptionSchema,
    PublicSingleFieldDependency: PublicSingleFieldDependencySchema,
    StringFieldSchema: StringFieldSchemaSchema,
    UnknownFieldSchema: UnknownFieldSchemaSchema,
  })
  .get('/automation/actions/2026-09/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getAutomationActions202609AppIdGetPageParams,
    query: AutomationModel.getAutomationActions202609AppIdGetPageQuery,
    response: { 200: 'CollectionResponsePublicActionDefinitionForwardPaging', default: t.Void() },
    detail: {
      tags: ['Definitions'],
      summary: 'Retrieve custom action definitions',
      description: 'Retrieve custom workflow action definitions by app ID.',
      operationId: 'get-/automation/actions/2026-09/{appId}_getPage',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post('/automation/actions/2026-09/:appId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.postAutomationActions202609AppIdCreateParams,
    body: 'PublicActionDefinitionEgg',
    response: { 201: 'PublicActionDefinition', default: t.Void() },
    detail: {
      tags: ['Definitions'],
      summary: 'Create a new custom action definition',
      description: 'Create a new custom workflow action.',
      operationId: 'post-/automation/actions/2026-09/{appId}_create',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/automation/actions/2026-09/:appId/:definitionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getAutomationActions202609AppIdDefinitionIdGetByIdParams,
    query: AutomationModel.getAutomationActions202609AppIdDefinitionIdGetByIdQuery,
    response: { 200: 'PublicActionDefinition', default: t.Void() },
    detail: {
      tags: ['Definitions'],
      summary: 'Retrieve a custom action definition',
      description: 'Retrieve a custom workflow action definition by ID.',
      operationId: 'get-/automation/actions/2026-09/{appId}/{definitionId}_getById',
      security: [{ developer_hapikey: [] }],
    },
  })
  .delete('/automation/actions/2026-09/:appId/:definitionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.deleteAutomationActions202609AppIdDefinitionIdArchiveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Definitions'],
      summary: 'Delete an action definition',
      description: 'Delete an action definition by ID.',
      operationId: 'delete-/automation/actions/2026-09/{appId}/{definitionId}_archive',
      security: [{ developer_hapikey: [] }],
    },
  })
  .patch('/automation/actions/2026-09/:appId/:definitionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.patchAutomationActions202609AppIdDefinitionIdUpdateParams,
    body: 'PublicActionDefinitionPatch',
    response: { 200: 'PublicActionDefinition', default: t.Void() },
    detail: {
      tags: ['Definitions'],
      summary: 'Update an existing action definition',
      description: 'Update an existing action definition by ID.',
      operationId: 'patch-/automation/actions/2026-09/{appId}/{definitionId}_update',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/automation/actions/2026-09/:appId/:definitionId/functions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getAutomationActions202609AppIdDefinitionIdFunctionsGetPageParams,
    response: {
      200: 'CollectionResponsePublicActionFunctionIdentifierNoPaging',
      default: t.Void(),
    },
    detail: {
      tags: ['Functions'],
      summary: 'Retrieve functions for a given definition',
      description: 'Retrieve all functions included in a definition.',
      operationId: 'get-/automation/actions/2026-09/{appId}/{definitionId}/functions_getPage',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeGetByFunctionTypeParams,
      response: { 200: 'PublicActionFunction', default: t.Void() },
      detail: {
        tags: ['Functions'],
        summary: 'Retrieve functions by a type for a given definition',
        description: 'Retrieve functions of a specific type for a given definition.',
        operationId:
          'get-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}_getByFunctionType',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeCreateOrReplaceByFunctionTypeParams,
      response: { 200: 'PublicActionFunctionIdentifier', default: t.Void() },
      detail: {
        tags: ['Functions'],
        summary: 'Insert a function for a definition',
        description: 'Add a function for a given definition.',
        operationId:
          'put-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}_createOrReplaceByFunctionType',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeArchiveByFunctionTypeParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Functions'],
        summary: 'Delete a function for a definition',
        description: 'Delete a function within a given definition.',
        operationId:
          'delete-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}_archiveByFunctionType',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdGetByIdParams,
      response: { 200: 'PublicActionFunction', default: t.Void() },
      detail: {
        tags: ['Functions'],
        summary: 'Retrieve a function from a given definition',
        description: 'Retrieve a specific function from a given definition.',
        operationId:
          'get-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}_getById',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdCreateOrReplaceParams,
      response: { 200: 'PublicActionFunctionIdentifier', default: t.Void() },
      detail: {
        tags: ['Functions'],
        summary: 'Update a function for a definition',
        description: 'Update a function for a given definition by ID.',
        operationId:
          'put-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}_createOrReplace',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdArchiveParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Functions'],
        summary: 'Archive a function for a definition',
        description: 'Archive a function for a specific definition.',
        operationId:
          'delete-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}_archive',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .get('/automation/actions/2026-09/:appId/:definitionId/requires-object', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      AutomationModel.getAutomationActions202609AppIdDefinitionIdRequiresObjectAutomationV4ActionsAppIdDefinitionIdRequiresObjectParams,
    response: { 200: 'PublicActionDefinitionRequiresObjectResponse', default: t.Void() },
    detail: {
      tags: ['Definitions'],
      summary: 'Retrieve the object requirement status for a custom action definition.',
      description: 'Retrieve whether a custom action definition requires an object.',
      operationId:
        'get-/automation/actions/2026-09/{appId}/{definitionId}/requires-object_/automation/v4/actions/{appId}/{definitionId}/requires-object',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.postAutomationActions202609AppIdDefinitionIdRequiresObjectAutomationV4ActionsAppIdDefinitionIdRequiresObjectParams,
      body: 'PublicActionDefinitionRequiresObjectRequest',
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Definitions'],
        summary: 'Set the object requirement for a custom action definition.',
        description: 'Set whether a custom action definition requires an object.',
        operationId:
          'post-/automation/actions/2026-09/{appId}/{definitionId}/requires-object_/automation/v4/actions/{appId}/{definitionId}/requires-object',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .get('/automation/actions/2026-09/:appId/:definitionId/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getAutomationActions202609AppIdDefinitionIdRevisionsGetPageParams,
    query: AutomationModel.getAutomationActions202609AppIdDefinitionIdRevisionsGetPageQuery,
    response: { 200: 'CollectionResponsePublicActionRevisionForwardPaging', default: t.Void() },
    detail: {
      tags: ['Revisions'],
      summary: 'Retrieve revisions for a given definition',
      description: 'Retrieve the versions of a definition by ID.',
      operationId: 'get-/automation/actions/2026-09/{appId}/{definitionId}/revisions_getPage',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions/:revisionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdGetByIdParams,
      response: { 200: 'PublicActionRevision', default: t.Void() },
      detail: {
        tags: ['Revisions'],
        summary: 'Retrieve a specific revision of a definition',
        description: 'Retrieve a specific revision of a definition by revision ID.',
        operationId:
          'get-/automation/actions/2026-09/{appId}/{definitionId}/revisions/{revisionId}_getById',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .post('/automation/actions/callbacks/2026-09/complete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputCallbackCompletionBatchRequest',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Callbacks'],
      summary: 'Complete a batch of callbacks',
      description: 'Complete a batch of blocked action executions.',
      operationId: 'post-/automation/actions/callbacks/2026-09/complete_completeBatch',
      security: [
        { oauth2: ['workflows.all.publish'] },
        { oauth2: ['workflows.trigger'] },
        { oauth2: ['workflows.all.trigger'] },
        { oauth2: ['workflows.write'] },
        { oauth2: ['workflows.all.write'] },
        { oauth2: ['workflows.publish'] },
        { oauth2: ['workflows.delete'] },
        { oauth2: ['workflows.all.delete'] },
        { oauth2: ['workflows.all.read'] },
        { oauth2: ['workflows.read'] },
      ],
    },
  })
  .post('/automation/actions/callbacks/2026-09/:callbackId/complete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.postAutomationActionsCallbacks202609CallbackIdCompleteCompleteParams,
    body: 'CallbackCompletionRequest',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Callbacks'],
      summary: 'Completes a callback',
      description: 'Complete a specific blocked action execution by ID.',
      operationId: 'post-/automation/actions/callbacks/2026-09/{callbackId}/complete_complete',
      security: [
        { oauth2: ['workflows.all.publish'] },
        { oauth2: ['workflows.trigger'] },
        { oauth2: ['workflows.all.trigger'] },
        { oauth2: ['workflows.write'] },
        { oauth2: ['workflows.all.write'] },
        { oauth2: ['workflows.publish'] },
        { oauth2: ['workflows.delete'] },
        { oauth2: ['workflows.all.delete'] },
        { oauth2: ['workflows.all.read'] },
        { oauth2: ['workflows.read'] },
      ],
    },
  })

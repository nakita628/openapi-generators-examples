import { Elysia, t } from 'elysia'
import {
  AmqpExternalRulePatchSchema,
  AmqpExternalRulePostSchema,
  AmqpExternalRuleResponseSchema,
  AmqpRulePatchSchema,
  AmqpRulePostSchema,
  AmqpRuleResponseSchema,
  AppPatchSchema,
  AppResponseSchema,
  AwsAccessKeysSchema,
  AwsAccessKeysResponseSchema,
  AwsAssumeRoleSchema,
  AwsKinesisRulePatchSchema,
  AwsKinesisRulePostSchema,
  AwsKinesisRuleResponseSchema,
  AwsLambdaRulePatchSchema,
  AwsLambdaRulePostSchema,
  AwsLambdaRuleResponseSchema,
  AwsSqsRulePatchSchema,
  AwsSqsRulePostSchema,
  AwsSqsRuleResponseSchema,
  AzureFunctionRulePatchSchema,
  AzureFunctionRulePostSchema,
  AzureFunctionRuleResponseSchema,
  CloudflareWorkerRulePatchSchema,
  CloudflareWorkerRulePostSchema,
  CloudflareWorkerRuleResponseSchema,
  ErrorSchema,
  GoogleCloudFunctionRulePatchSchema,
  GoogleCloudFunctionRulePostSchema,
  GoogleCloudFunctionRuleResponseSchema,
  HttpRulePatchSchema,
  HttpRulePostSchema,
  HttpRuleResponseSchema,
  IftttRulePatchSchema,
  IftttRulePostSchema,
  IftttRuleResponseSchema,
  KeyPatchSchema,
  KeyPostSchema,
  KeyResponseSchema,
  NamespacePatchSchema,
  NamespacePostSchema,
  NamespaceResponseSchema,
  QueueSchema,
  QueueResponseSchema,
  RulePatchSchema,
  RulePostSchema,
  RuleResponseSchema,
  RuleSourceSchema,
  UnsupportedRuleResponseSchema,
  ZapierRulePatchSchema,
  ZapierRulePostSchema,
  ZapierRuleResponseSchema,
} from '../../components/schemas'
import { AppsModel } from './model'

export const apps = new Elysia()
  .model({
    AmqpExternalRulePatch: AmqpExternalRulePatchSchema,
    AmqpExternalRulePost: AmqpExternalRulePostSchema,
    AmqpExternalRuleResponse: AmqpExternalRuleResponseSchema,
    AmqpRulePatch: AmqpRulePatchSchema,
    AmqpRulePost: AmqpRulePostSchema,
    AmqpRuleResponse: AmqpRuleResponseSchema,
    AppPatch: AppPatchSchema,
    AppResponse: AppResponseSchema,
    AwsAccessKeys: AwsAccessKeysSchema,
    AwsAccessKeysResponse: AwsAccessKeysResponseSchema,
    AwsAssumeRole: AwsAssumeRoleSchema,
    AwsKinesisRulePatch: AwsKinesisRulePatchSchema,
    AwsKinesisRulePost: AwsKinesisRulePostSchema,
    AwsKinesisRuleResponse: AwsKinesisRuleResponseSchema,
    AwsLambdaRulePatch: AwsLambdaRulePatchSchema,
    AwsLambdaRulePost: AwsLambdaRulePostSchema,
    AwsLambdaRuleResponse: AwsLambdaRuleResponseSchema,
    AwsSqsRulePatch: AwsSqsRulePatchSchema,
    AwsSqsRulePost: AwsSqsRulePostSchema,
    AwsSqsRuleResponse: AwsSqsRuleResponseSchema,
    AzureFunctionRulePatch: AzureFunctionRulePatchSchema,
    AzureFunctionRulePost: AzureFunctionRulePostSchema,
    AzureFunctionRuleResponse: AzureFunctionRuleResponseSchema,
    CloudflareWorkerRulePatch: CloudflareWorkerRulePatchSchema,
    CloudflareWorkerRulePost: CloudflareWorkerRulePostSchema,
    CloudflareWorkerRuleResponse: CloudflareWorkerRuleResponseSchema,
    Error: ErrorSchema,
    GoogleCloudFunctionRulePatch: GoogleCloudFunctionRulePatchSchema,
    GoogleCloudFunctionRulePost: GoogleCloudFunctionRulePostSchema,
    GoogleCloudFunctionRuleResponse: GoogleCloudFunctionRuleResponseSchema,
    HttpRulePatch: HttpRulePatchSchema,
    HttpRulePost: HttpRulePostSchema,
    HttpRuleResponse: HttpRuleResponseSchema,
    IftttRulePatch: IftttRulePatchSchema,
    IftttRulePost: IftttRulePostSchema,
    IftttRuleResponse: IftttRuleResponseSchema,
    KeyPatch: KeyPatchSchema,
    KeyPost: KeyPostSchema,
    KeyResponse: KeyResponseSchema,
    NamespacePatch: NamespacePatchSchema,
    NamespacePost: NamespacePostSchema,
    NamespaceResponse: NamespaceResponseSchema,
    Queue: QueueSchema,
    QueueResponse: QueueResponseSchema,
    RulePatch: RulePatchSchema,
    RulePost: RulePostSchema,
    RuleResponse: RuleResponseSchema,
    RuleSource: RuleSourceSchema,
    UnsupportedRuleResponse: UnsupportedRuleResponseSchema,
    ZapierRulePatch: ZapierRulePatchSchema,
    ZapierRulePost: ZapierRulePostSchema,
    ZapierRuleResponse: ZapierRuleResponseSchema,
  })
  .get('/apps/:app_id/keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getAppsByApp_idKeysParams,
    response: {
      200: AppsModel.getAppsByApp_idKeysResponse200,
      401: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['keys'],
      summary: 'Lists app keys',
      description: 'Lists the API keys associated with the application ID.',
      operationId: 'getAppsByApp_idKeys',
      security: [{ bearer_auth: [] }],
    },
  })
  .post('/apps/:app_id/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByApp_idKeysParams,
    body: 'KeyPost',
    response: {
      201: 'KeyResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['keys'],
      summary: 'Creates a key',
      description: 'Creates an API key for the application specified.',
      operationId: 'postAppsByApp_idKeys',
      security: [{ bearer_auth: [] }],
    },
  })
  .patch('/apps/:app_id/keys/:key_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.patchAppsByApp_idKeysByKey_idParams,
    body: 'KeyPatch',
    response: {
      200: 'KeyResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['keys'],
      summary: 'Updates a key',
      description:
        'Update the API key with the specified key ID, for the application with the specified application ID.',
      operationId: 'patchAppsByApp_idKeysByKey_id',
      security: [{ bearer_auth: [] }],
    },
  })
  .post('/apps/:app_id/keys/:key_id/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByApp_idKeysByKey_idRevokeParams,
    response: { 200: t.Void(), 401: 'Error', 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['keys'],
      summary: 'Revokes a key',
      description:
        'Revokes the API key with the specified ID, with the Application ID. This deletes the key.',
      operationId: 'postAppsByApp_idKeysByKey_idRevoke',
      security: [{ bearer_auth: [] }],
    },
  })
  .get('/apps/:app_id/namespaces', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getAppsByApp_idNamespacesParams,
    response: {
      200: AppsModel.getAppsByApp_idNamespacesResponse200,
      401: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['namespaces'],
      summary: 'Lists namespaces',
      description: 'List the namespaces for the specified application ID.',
      operationId: 'getAppsByApp_idNamespaces',
      security: [{ bearer_auth: [] }],
    },
  })
  .post('/apps/:app_id/namespaces', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByApp_idNamespacesParams,
    body: 'NamespacePost',
    response: {
      201: 'NamespaceResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['namespaces'],
      summary: 'Creates a namespace',
      description: 'Creates a namespace for the specified application ID.',
      operationId: 'postAppsByApp_idNamespaces',
      security: [{ bearer_auth: [] }],
    },
  })
  .delete('/apps/:app_id/namespaces/:namespace_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.deleteAppsByApp_idNamespacesByNamespace_idParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['namespaces'],
      summary: 'Deletes a namespace',
      description: 'Deletes the namespace with the specified ID, for the specified application ID.',
      operationId: 'deleteAppsByApp_idNamespacesByNamespace_id',
      security: [{ bearer_auth: [] }],
    },
  })
  .patch('/apps/:app_id/namespaces/:namespace_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.patchAppsByApp_idNamespacesByNamespace_idParams,
    body: 'NamespacePatch',
    response: {
      200: 'NamespaceResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['namespaces'],
      summary: 'Updates a namespace',
      description:
        'Updates the namespace with the specified ID, for the application with the specified application ID.',
      operationId: 'patchAppsByApp_idNamespacesByNamespace_id',
      security: [{ bearer_auth: [] }],
    },
  })
  .get('/apps/:app_id/queues', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getAppsByApp_idQueuesParams,
    response: {
      200: AppsModel.getAppsByApp_idQueuesResponse200,
      401: 'Error',
      404: 'Error',
      500: 'Error',
      503: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['queues'],
      summary: 'Lists queues',
      description: 'Lists the queues associated with the specified application ID.',
      operationId: 'getAppsByApp_idQueues',
      security: [{ bearer_auth: [] }],
    },
  })
  .post('/apps/:app_id/queues', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByApp_idQueuesParams,
    body: 'Queue',
    response: {
      201: 'QueueResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['queues'],
      summary: 'Creates a queue',
      description:
        'Creates a queue for the application specified by application ID. The properties for the queue to be created are specified in the request body.',
      operationId: 'postAppsByApp_idQueues',
      security: [{ bearer_auth: [] }],
    },
  })
  .delete('/apps/:app_id/queues/:queue_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.deleteAppsByApp_idQueuesByQueue_idParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['queues'],
      summary: 'Deletes a queue',
      description:
        'Delete the queue with the specified queue name, from the application with the specified application ID.',
      operationId: 'deleteAppsByApp_idQueuesByQueue_id',
      security: [{ bearer_auth: [] }],
    },
  })
  .get('/apps/:app_id/rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getAppsByApp_idRulesParams,
    response: {
      200: AppsModel.getAppsByApp_idRulesResponse200,
      401: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['rules'],
      summary: 'Lists Reactor rules',
      description: 'Lists the rules for the application specified by the application ID.',
      operationId: 'getAppsByApp_idRules',
      security: [{ bearer_auth: [] }],
    },
  })
  .post('/apps/:app_id/rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByApp_idRulesParams,
    body: 'RulePost',
    response: {
      201: 'RuleResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['rules'],
      summary: 'Creates a Reactor rule',
      description: 'Creates a rule for the application with the specified application ID.',
      operationId: 'postAppsByApp_idRules',
      security: [{ bearer_auth: [] }],
    },
  })
  .get('/apps/:app_id/rules/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getAppsByApp_idRulesByRule_idParams,
    response: { 200: 'RuleResponse', 401: 'Error', 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['rules'],
      summary: 'Gets a reactor rule by rule ID',
      description:
        'Returns the rule specified by the rule ID, for the application specified by application ID.',
      operationId: 'getAppsByApp_idRulesByRule_id',
      security: [{ bearer_auth: [] }],
    },
  })
  .delete('/apps/:app_id/rules/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.deleteAppsByApp_idRulesByRule_idParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['rules'],
      summary: 'Deletes a Reactor rule',
      operationId: 'deleteAppsByApp_idRulesByRule_id',
      security: [{ bearer_auth: [] }],
    },
  })
  .patch('/apps/:app_id/rules/:rule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.patchAppsByApp_idRulesByRule_idParams,
    body: 'RulePatch',
    response: {
      200: 'RuleResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['rules'],
      summary: 'Updates a Reactor rule',
      operationId: 'patchAppsByApp_idRulesByRule_id',
      security: [{ bearer_auth: [] }],
    },
  })
  .delete('/apps/:app_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.deleteAppsByApp_idParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error', 422: 'Error', 500: 'Error' },
    detail: {
      tags: ['apps'],
      summary: 'Deletes an app',
      description: 'Deletes the application with the specified application ID.',
      operationId: 'deleteAppsByApp_id',
      security: [{ bearer_auth: [] }],
    },
  })
  .patch('/apps/:app_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.patchAppsByApp_idParams,
    body: 'AppPatch',
    response: { 200: 'AppResponse', 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['apps'],
      summary: 'Updates an app',
      description: 'Updates the application with the specified application ID.',
      operationId: 'patchAppsByApp_id',
      security: [{ bearer_auth: [] }],
    },
  })
  .post('/apps/:app_id/pkcs12', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByApp_idPkcs12Params,
    body: AppsModel.postAppsByApp_idPkcs12Body,
    response: { 200: 'AppResponse', 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['apps'],
      summary: "Updates app's APNs info from a `.p12` file",
      description: "Updates the application's Apple Push Notification service (APNs) information.",
      operationId: 'postAppsByApp_idPkcs12',
      security: [{ bearer_auth: [] }],
    },
  })

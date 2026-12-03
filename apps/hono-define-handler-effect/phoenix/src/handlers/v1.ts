import { Hono } from 'hono'
import {
  getV1AnnotationConfigsHandler,
  postV1AnnotationConfigsHandler,
  getV1AnnotationConfigsConfigIdentifierHandler,
  putV1AnnotationConfigsConfigIdHandler,
  deleteV1AnnotationConfigsConfigIdHandler,
  getV1ProjectsProjectIdentifierAnnotationConfigsHandler,
  putV1ProjectsProjectIdentifierAnnotationConfigsHandler,
  putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler,
  deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler,
  getV1ProjectsProjectIdentifierSpanAnnotationsHandler,
  deleteV1ProjectsProjectIdentifierSpanAnnotationsHandler,
  getV1ProjectsProjectIdentifierTraceAnnotationsHandler,
  deleteV1ProjectsProjectIdentifierTraceAnnotationsHandler,
  getV1ProjectsProjectIdentifierSessionAnnotationsHandler,
  deleteV1ProjectsProjectIdentifierSessionAnnotationsHandler,
  getV1DatasetLabelsHandler,
  postV1DatasetLabelsHandler,
  getV1DatasetLabelsLabelIdHandler,
  deleteV1DatasetLabelsLabelIdHandler,
  patchV1DatasetLabelsLabelIdHandler,
  getV1DatasetsDatasetIdentifierLabelsHandler,
  putV1DatasetsDatasetIdentifierLabelsHandler,
  putV1DatasetsDatasetIdentifierLabelsLabelIdHandler,
  deleteV1DatasetsDatasetIdentifierLabelsLabelIdHandler,
  getV1DatasetsHandler,
  getV1DatasetsIdHandler,
  deleteV1DatasetsIdHandler,
  getV1DatasetsIdVersionsHandler,
  postV1DatasetsUploadHandler,
  getV1DatasetsIdExamplesHandler,
  deleteV1DatasetsIdExamplesHandler,
  getV1DatasetsDatasetIdentifierSplitsHandler,
  postV1DatasetsDatasetIdentifierSplitsHandler,
  deleteV1DatasetsDatasetIdentifierSplitsSplitIdHandler,
  patchV1DatasetsDatasetIdentifierSplitsSplitIdHandler,
  getV1DatasetsIdCsvHandler,
  getV1DatasetsIdJsonlHandler,
  getV1DatasetsIdJsonlOpenaiFtHandler,
  getV1DatasetsIdJsonlOpenaiEvalsHandler,
  getV1DatasetsDatasetIdExperimentsHandler,
  postV1DatasetsDatasetIdExperimentsHandler,
  getV1ExperimentsExperimentIdHandler,
  deleteV1ExperimentsExperimentIdHandler,
  patchV1ExperimentsExperimentIdHandler,
  getV1ExperimentsExperimentIdIncompleteRunsHandler,
  getV1ExperimentsExperimentIdJsonHandler,
  getV1ExperimentsExperimentIdCsvHandler,
  getV1ExperimentsExperimentIdTagsHandler,
  postV1ExperimentsExperimentIdTagsHandler,
  deleteV1ExperimentsExperimentIdTagsTagIdentifierHandler,
  getV1ExperimentsExperimentIdRunsHandler,
  postV1ExperimentsExperimentIdRunsHandler,
  getV1ExperimentsExperimentIdIncompleteEvaluationsHandler,
  postV1ExperimentEvaluationsHandler,
  getV1ProjectsProjectIdentifierTracesHandler,
  deleteV1ProjectsProjectIdentifierTracesHandler,
  postV1TraceAnnotationsHandler,
  postV1TraceNotesHandler,
  postV1TracesTransferHandler,
  deleteV1TracesTraceIdentifierHandler,
  getV1ProjectsProjectIdentifierSpansOtlpv1Handler,
  getV1ProjectsProjectIdentifierSpansHandler,
  postV1ProjectsProjectIdentifierSpansHandler,
  postV1SpanAnnotationsHandler,
  postV1SpanNotesHandler,
  getV1SpansSpanIdentifierHandler,
  deleteV1SpansSpanIdentifierHandler,
  getV1PromptsHandler,
  postV1PromptsHandler,
  getV1PromptsPromptIdentifierVersionsHandler,
  postV1PromptsPromptIdentifierVersionsHandler,
  getV1PromptVersionsPromptVersionIdHandler,
  getV1PromptsPromptIdentifierTagsTagNameHandler,
  getV1PromptsPromptIdentifierLatestHandler,
  getV1PromptVersionsPromptVersionIdTagsHandler,
  postV1PromptVersionsPromptVersionIdTagsHandler,
  deleteV1PromptVersionsPromptVersionIdTagsTagNameHandler,
  deleteV1PromptsPromptIdentifierHandler,
  patchV1PromptsPromptIdentifierHandler,
  getV1ProjectsHandler,
  postV1ProjectsHandler,
  getV1ProjectsProjectIdentifierHandler,
  putV1ProjectsProjectIdentifierHandler,
  deleteV1ProjectsProjectIdentifierHandler,
  patchV1ProjectsProjectIdentifierRetentionHandler,
  getV1ModelProvidersHandler,
  getV1CustomModelProvidersHandler,
  getV1SessionsSessionIdentifierHandler,
  deleteV1SessionsSessionIdentifierHandler,
  postV1SessionsDeleteHandler,
  getV1ProjectsProjectIdentifierSessionsHandler,
  postV1SessionAnnotationsHandler,
  postV1SessionNotesHandler,
  postV1DocumentAnnotationsHandler,
  getV1UserHandler,
  getV1UsersHandler,
  postV1UsersHandler,
  deleteV1UsersUserIdHandler,
  putV1SecretsHandler,
  getV1UserApiKeysHandler,
  postV1UserApiKeysHandler,
  getV1UsersApiKeysHandler,
  deleteV1UserApiKeysApiKeyIdHandler,
  getV1SystemApiKeysHandler,
  postV1SystemApiKeysHandler,
  deleteV1SystemApiKeysApiKeyIdHandler,
  postV1ChatCompletionsHandler,
  getV1AgentSessionsHandler,
  postV1AgentSessionsHandler,
  getV1AgentSessionsSessionIdHandler,
  patchV1AgentSessionsSessionIdHandler,
  getV1AgentSessionsSessionIdMessagesHandler,
  postV1AgentSessionsSessionIdCompactHandler,
  postV1AgentSessionsSessionIdToolOutputsHandler,
  postV1AgentSessionsSessionIdToolApprovalsHandler,
  postV1AgentSessionsSessionIdChatHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/annotation_configs',
    getV1AnnotationConfigsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/annotation_configs',
    postV1AnnotationConfigsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/annotation_configs/:config_identifier',
    getV1AnnotationConfigsConfigIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/annotation_configs/:config_id',
    putV1AnnotationConfigsConfigIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/annotation_configs/:config_id',
    deleteV1AnnotationConfigsConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_identifier/annotation_configs',
    getV1ProjectsProjectIdentifierAnnotationConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:project_identifier/annotation_configs',
    putV1ProjectsProjectIdentifierAnnotationConfigsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project_identifier/span_annotations',
    getV1ProjectsProjectIdentifierSpanAnnotationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_identifier/span_annotations',
    deleteV1ProjectsProjectIdentifierSpanAnnotationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_identifier/trace_annotations',
    getV1ProjectsProjectIdentifierTraceAnnotationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_identifier/trace_annotations',
    deleteV1ProjectsProjectIdentifierTraceAnnotationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_identifier/session_annotations',
    getV1ProjectsProjectIdentifierSessionAnnotationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_identifier/session_annotations',
    deleteV1ProjectsProjectIdentifierSessionAnnotationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dataset_labels',
    getV1DatasetLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataset_labels',
    postV1DatasetLabelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dataset_labels/:label_id',
    getV1DatasetLabelsLabelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/dataset_labels/:label_id',
    deleteV1DatasetLabelsLabelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/dataset_labels/:label_id',
    patchV1DatasetLabelsLabelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:dataset_identifier/labels',
    getV1DatasetsDatasetIdentifierLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/datasets/:dataset_identifier/labels',
    putV1DatasetsDatasetIdentifierLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/datasets/:dataset_identifier/labels/:label_id',
    putV1DatasetsDatasetIdentifierLabelsLabelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/datasets/:dataset_identifier/labels/:label_id',
    deleteV1DatasetsDatasetIdentifierLabelsLabelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets',
    getV1DatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:id',
    getV1DatasetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/datasets/:id',
    deleteV1DatasetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:id/versions',
    getV1DatasetsIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/datasets/upload',
    postV1DatasetsUploadHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:id/examples',
    getV1DatasetsIdExamplesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/datasets/:id/examples',
    deleteV1DatasetsIdExamplesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:dataset_identifier/splits',
    getV1DatasetsDatasetIdentifierSplitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/datasets/:dataset_identifier/splits',
    postV1DatasetsDatasetIdentifierSplitsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/datasets/:dataset_identifier/splits/:split_id',
    deleteV1DatasetsDatasetIdentifierSplitsSplitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/datasets/:dataset_identifier/splits/:split_id',
    patchV1DatasetsDatasetIdentifierSplitsSplitIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:id/csv',
    getV1DatasetsIdCsvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:id/jsonl',
    getV1DatasetsIdJsonlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_ft',
    getV1DatasetsIdJsonlOpenaiFtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_evals',
    getV1DatasetsIdJsonlOpenaiEvalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:dataset_id/experiments',
    getV1DatasetsDatasetIdExperimentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/datasets/:dataset_id/experiments',
    postV1DatasetsDatasetIdExperimentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:experiment_id',
    getV1ExperimentsExperimentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/experiments/:experiment_id',
    deleteV1ExperimentsExperimentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/experiments/:experiment_id',
    patchV1ExperimentsExperimentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-runs',
    getV1ExperimentsExperimentIdIncompleteRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:experiment_id/json',
    getV1ExperimentsExperimentIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:experiment_id/csv',
    getV1ExperimentsExperimentIdCsvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:experiment_id/tags',
    getV1ExperimentsExperimentIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:experiment_id/tags',
    postV1ExperimentsExperimentIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/experiments/:experiment_id/tags/:tag_identifier',
    deleteV1ExperimentsExperimentIdTagsTagIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:experiment_id/runs',
    getV1ExperimentsExperimentIdRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:experiment_id/runs',
    postV1ExperimentsExperimentIdRunsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-evaluations',
    getV1ExperimentsExperimentIdIncompleteEvaluationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiment_evaluations',
    postV1ExperimentEvaluationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_identifier/traces',
    getV1ProjectsProjectIdentifierTracesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_identifier/traces',
    deleteV1ProjectsProjectIdentifierTracesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/trace_annotations',
    postV1TraceAnnotationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/trace_notes',
    postV1TraceNotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/traces/transfer',
    postV1TracesTransferHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/traces/:trace_identifier',
    deleteV1TracesTraceIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_identifier/spans/otlpv1',
    getV1ProjectsProjectIdentifierSpansOtlpv1Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_identifier/spans',
    getV1ProjectsProjectIdentifierSpansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project_identifier/spans',
    postV1ProjectsProjectIdentifierSpansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/span_annotations',
    postV1SpanAnnotationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/span_notes',
    postV1SpanNotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/spans/:span_identifier',
    getV1SpansSpanIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/spans/:span_identifier',
    deleteV1SpansSpanIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/prompts',
    getV1PromptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/prompts',
    postV1PromptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/prompts/:prompt_identifier/versions',
    getV1PromptsPromptIdentifierVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/prompts/:prompt_identifier/versions',
    postV1PromptsPromptIdentifierVersionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/prompt_versions/:prompt_version_id',
    getV1PromptVersionsPromptVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/prompts/:prompt_identifier/tags/:tag_name',
    getV1PromptsPromptIdentifierTagsTagNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/prompts/:prompt_identifier/latest',
    getV1PromptsPromptIdentifierLatestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/prompt_versions/:prompt_version_id/tags',
    getV1PromptVersionsPromptVersionIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/prompt_versions/:prompt_version_id/tags',
    postV1PromptVersionsPromptVersionIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/prompt_versions/:prompt_version_id/tags/:tag_name',
    deleteV1PromptVersionsPromptVersionIdTagsTagNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/prompts/:prompt_identifier',
    deleteV1PromptsPromptIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/prompts/:prompt_identifier',
    patchV1PromptsPromptIdentifierHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects',
    getV1ProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects',
    postV1ProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_identifier',
    getV1ProjectsProjectIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:project_identifier',
    putV1ProjectsProjectIdentifierHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_identifier',
    deleteV1ProjectsProjectIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:project_identifier/retention',
    patchV1ProjectsProjectIdentifierRetentionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/model_providers',
    getV1ModelProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/custom_model_providers',
    getV1CustomModelProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sessions/:session_identifier',
    getV1SessionsSessionIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/sessions/:session_identifier',
    deleteV1SessionsSessionIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sessions/delete',
    postV1SessionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_identifier/sessions',
    getV1ProjectsProjectIdentifierSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/session_annotations',
    postV1SessionAnnotationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/session_notes',
    postV1SessionNotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/document_annotations',
    postV1DocumentAnnotationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/user',
    getV1UserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users',
    getV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users',
    postV1UsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/users/:user_id',
    deleteV1UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/secrets',
    putV1SecretsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/user/api_keys',
    getV1UserApiKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/user/api_keys',
    postV1UserApiKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/api_keys',
    getV1UsersApiKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/user/api_keys/:api_key_id',
    deleteV1UserApiKeysApiKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/system/api_keys',
    getV1SystemApiKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/system/api_keys',
    postV1SystemApiKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/system/api_keys/:api_key_id',
    deleteV1SystemApiKeysApiKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/chat/completions',
    postV1ChatCompletionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agent_sessions',
    getV1AgentSessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agent_sessions',
    postV1AgentSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agent_sessions/:session_id',
    getV1AgentSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/agent_sessions/:session_id',
    patchV1AgentSessionsSessionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agent_sessions/:session_id/messages',
    getV1AgentSessionsSessionIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agent_sessions/:session_id/compact',
    postV1AgentSessionsSessionIdCompactHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_outputs',
    postV1AgentSessionsSessionIdToolOutputsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_approvals',
    postV1AgentSessionsSessionIdToolApprovalsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agent_sessions/:session_id/chat',
    postV1AgentSessionsSessionIdChatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

import { t, type UnwrapSchema } from 'elysia'
import { UploadDatasetResponseBodySchema } from '../../components/schemas'

export const V1Model = {
  listAnnotationConfigsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (base64-encoded annotation config ID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Maximum number of configs to return',
        default: 100,
      }),
    ),
  }),
  getAnnotationConfigParams: t.Object({
    config_identifier: t.String({
      title: 'Config Identifier',
      description: 'ID or name of the annotation configuration',
    }),
  }),
  updateAnnotationConfigParams: t.Object({
    config_identifier: t.String({
      title: 'Config Id',
      description: 'ID of the annotation configuration',
    }),
  }),
  deleteAnnotationConfigParams: t.Object({
    config_identifier: t.String({
      title: 'Config Id',
      description: 'ID of the annotation configuration',
    }),
  }),
  getProjectAnnotationConfigsParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description: 'The project identifier: either project ID or project name.',
    }),
  }),
  getProjectAnnotationConfigsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (base64-encoded annotation config ID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Maximum number of configs to return',
        default: 100,
      }),
    ),
  }),
  setProjectAnnotationConfigsParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description: 'The project identifier: either project ID or project name.',
    }),
  }),
  assignAnnotationConfigToProjectParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description: 'The project identifier: either project ID or project name.',
    }),
    config_identifier: t.String({
      title: 'Config Identifier',
      description: 'The annotation configuration identifier: either ID or name.',
    }),
  }),
  unassignAnnotationConfigFromProjectParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description: 'The project identifier: either project ID or project name.',
    }),
    config_identifier: t.String({
      title: 'Config Identifier',
      description: 'The annotation configuration identifier: either ID or name.',
    }),
  }),
  listSpanAnnotationsBySpanIdsParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  listSpanAnnotationsBySpanIdsQuery: t.Object({
    span_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Span Ids',
        description:
          'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
      }),
    ),
    identifier: t.Optional(
      t.Union([t.Array(t.String({ minLength: 1 })), t.Null()], {
        title: 'Identifier',
        description:
          'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
      }),
    ),
    include_annotation_names: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Include Annotation Names',
        description:
          'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
      }),
    ),
    exclude_annotation_names: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Exclude Annotation Names',
        description: 'Optional list of annotation names to exclude from results.',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Cursor', description: 'A cursor for pagination' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 10000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The maximum number of annotations to return in a single request',
        default: 10,
      }),
    ),
  }),
  deleteSpanAnnotationsParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  deleteSpanAnnotationsQuery: t.Object({
    name: t.Optional(
      t.Union([t.String({ minLength: 1 }), t.Null()], {
        title: 'Name',
        description:
          'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
      }),
    ),
    identifier: t.Optional(
      t.Union([t.String({ minLength: 1 }), t.Null()], {
        title: 'Identifier',
        description:
          'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
      }),
    ),
    annotator_kind: t.Optional(
      t.Union(
        [
          t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], { default: undefined }),
          t.Null(),
        ],
        {
          title: 'Annotator Kind',
          description:
            'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
        },
      ),
    ),
    start_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Time',
        description:
          'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Time',
        description:
          'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
      }),
    ),
    delete_all: t.Optional(
      t.Boolean({
        title: 'Delete All',
        description:
          'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
        default: false,
      }),
    ),
  }),
  listTraceAnnotationsByTraceIdsParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  listTraceAnnotationsByTraceIdsQuery: t.Object({
    trace_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Trace Ids',
        description:
          'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
      }),
    ),
    identifier: t.Optional(
      t.Union([t.Array(t.String({ minLength: 1 })), t.Null()], {
        title: 'Identifier',
        description:
          'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
      }),
    ),
    include_annotation_names: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Include Annotation Names',
        description:
          'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
      }),
    ),
    exclude_annotation_names: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Exclude Annotation Names',
        description: 'Optional list of annotation names to exclude from results.',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Cursor', description: 'A cursor for pagination' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 10000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The maximum number of annotations to return in a single request',
        default: 10,
      }),
    ),
  }),
  deleteTraceAnnotationsParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  deleteTraceAnnotationsQuery: t.Object({
    name: t.Optional(
      t.Union([t.String({ minLength: 1 }), t.Null()], {
        title: 'Name',
        description:
          'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
      }),
    ),
    identifier: t.Optional(
      t.Union([t.String({ minLength: 1 }), t.Null()], {
        title: 'Identifier',
        description:
          'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
      }),
    ),
    annotator_kind: t.Optional(
      t.Union(
        [
          t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], { default: undefined }),
          t.Null(),
        ],
        {
          title: 'Annotator Kind',
          description:
            'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
        },
      ),
    ),
    start_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Time',
        description:
          'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Time',
        description:
          'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
      }),
    ),
    delete_all: t.Optional(
      t.Boolean({
        title: 'Delete All',
        description:
          'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
        default: false,
      }),
    ),
  }),
  listSessionAnnotationsBySessionIdsParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  listSessionAnnotationsBySessionIdsQuery: t.Object({
    session_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Session Ids',
        description:
          'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
      }),
    ),
    identifier: t.Optional(
      t.Union([t.Array(t.String({ minLength: 1 })), t.Null()], {
        title: 'Identifier',
        description:
          'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
      }),
    ),
    include_annotation_names: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Include Annotation Names',
        description:
          'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
      }),
    ),
    exclude_annotation_names: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Exclude Annotation Names',
        description: 'Optional list of annotation names to exclude from results.',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Cursor', description: 'A cursor for pagination' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 10000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The maximum number of annotations to return in a single request',
        default: 10,
      }),
    ),
  }),
  deleteSessionAnnotationsParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  deleteSessionAnnotationsQuery: t.Object({
    name: t.Optional(
      t.Union([t.String({ minLength: 1 }), t.Null()], {
        title: 'Name',
        description:
          'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
      }),
    ),
    identifier: t.Optional(
      t.Union([t.String({ minLength: 1 }), t.Null()], {
        title: 'Identifier',
        description:
          'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
      }),
    ),
    annotator_kind: t.Optional(
      t.Union(
        [
          t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], { default: undefined }),
          t.Null(),
        ],
        {
          title: 'Annotator Kind',
          description:
            'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
        },
      ),
    ),
    start_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Time',
        description:
          'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Time',
        description:
          'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
      }),
    ),
    delete_all: t.Optional(
      t.Boolean({
        title: 'Delete All',
        description:
          'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
        default: false,
      }),
    ),
  }),
  listDatasetLabelsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (a dataset label GlobalID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of dataset labels to return at a time.',
        default: 100,
      }),
    ),
  }),
  getDatasetLabelParams: t.Object({
    label_id: t.String({ title: 'Label Id', description: 'The ID of the dataset label' }),
  }),
  deleteDatasetLabelParams: t.Object({
    label_id: t.String({ title: 'Label Id', description: 'The ID of the dataset label' }),
  }),
  updateDatasetLabelParams: t.Object({
    label_id: t.String({ title: 'Label Id', description: 'The ID of the dataset label' }),
  }),
  listDatasetLabelsForDatasetParams: t.Object({
    dataset_identifier: t.String({
      title: 'Dataset Identifier',
      description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
    }),
  }),
  setDatasetLabelsForDatasetParams: t.Object({
    dataset_identifier: t.String({
      title: 'Dataset Identifier',
      description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
    }),
  }),
  addDatasetLabelToDatasetParams: t.Object({
    dataset_identifier: t.String({
      title: 'Dataset Identifier',
      description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
    }),
    label_id: t.String({ title: 'Label Id', description: 'The ID of the dataset label to apply' }),
  }),
  removeDatasetLabelFromDatasetParams: t.Object({
    dataset_identifier: t.String({
      title: 'Dataset Identifier',
      description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
    }),
    label_id: t.String({ title: 'Label Id', description: 'The ID of the dataset label to remove' }),
  }),
  listDatasetsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Cursor', description: 'Cursor for pagination' }),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description: 'An optional dataset name to filter by',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of datasets to return at a time.',
        default: 10,
      }),
    ),
  }),
  getDatasetParams: t.Object({
    dataset_identifier: t.String({ title: 'Id', description: 'The ID of the dataset' }),
  }),
  deleteDatasetByIdParams: t.Object({
    dataset_identifier: t.String({ title: 'Id', description: 'The ID of the dataset to delete.' }),
  }),
  listDatasetVersionsByDatasetIdParams: t.Object({
    dataset_identifier: t.String({ title: 'Id', description: 'The ID of the dataset' }),
  }),
  listDatasetVersionsByDatasetIdQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Cursor', description: 'Cursor for pagination' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of dataset versions to return at a time',
        default: 10,
      }),
    ),
  }),
  uploadDatasetQuery: t.Object({
    sync: t.Optional(
      t.Boolean({
        title: 'Sync',
        description:
          'If true, fulfill request synchronously and return JSON containing dataset_id.',
        default: false,
      }),
    ),
  }),
  uploadDatasetBody: t.Object({
    action: t.Optional(t.UnionEnum(['create', 'append', 'update'], { default: undefined })),
    name: t.String(),
    description: t.Optional(t.String()),
    inputs: t.Array(t.Object({})),
    outputs: t.Optional(t.Array(t.Object({}))),
    metadata: t.Optional(t.Array(t.Object({}))),
    splits: t.Optional(
      t.Array(t.Union([t.String(), t.Array(t.String()), t.Null()]), {
        description: 'Split per example: string, string array, or null',
      }),
    ),
    span_ids: t.Optional(
      t.Array(t.Union([t.String(), t.Null()]), {
        description: 'Span IDs to link examples back to spans',
      }),
    ),
    example_ids: t.Optional(
      t.Array(t.Union([t.String(), t.Null()]), {
        description:
          "Optional example ID per example. If provided, it is used as the example's stable public ID.",
      }),
    ),
  }),
  uploadDatasetResponse200: t.Union([UploadDatasetResponseBodySchema, t.Null()], {
    title: 'Response Uploaddataset',
  }),
  getDatasetExamplesParams: t.Object({
    dataset_identifier: t.String({ title: 'Id', description: 'The ID of the dataset' }),
  }),
  getDatasetExamplesQuery: t.Object({
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      }),
    ),
    split: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Split',
        description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
      }),
    ),
  }),
  deleteDatasetExamplesParams: t.Object({
    dataset_identifier: t.String({ title: 'Id', description: 'The ID of the dataset' }),
  }),
  deleteDatasetExamplesQuery: t.Object({
    example_ids: t.Array(t.String(), {
      maxItems: 100,
      title: 'Example Ids',
      description:
        'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
    }),
  }),
  listDatasetSplitsParams: t.Object({
    dataset_identifier: t.String({
      title: 'Dataset Identifier',
      description: 'The dataset identifier: either dataset ID or dataset name.',
    }),
  }),
  listDatasetSplitsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Cursor', description: 'Cursor for pagination' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 1000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of dataset splits to return at a time.',
        default: 10,
      }),
    ),
  }),
  createDatasetSplitParams: t.Object({
    dataset_identifier: t.String({
      title: 'Dataset Identifier',
      description: 'The dataset identifier: either dataset ID or dataset name.',
    }),
  }),
  deleteDatasetSplitParams: t.Object({
    dataset_identifier: t.String({
      title: 'Dataset Identifier',
      description: 'The dataset identifier: either dataset ID or dataset name.',
    }),
    split_id: t.String({
      title: 'Split Id',
      description: 'The ID (GlobalID) of the dataset split.',
    }),
  }),
  updateDatasetSplitParams: t.Object({
    dataset_identifier: t.String({
      title: 'Dataset Identifier',
      description: 'The dataset identifier: either dataset ID or dataset name.',
    }),
    split_id: t.String({
      title: 'Split Id',
      description: 'The ID (GlobalID) of the dataset split.',
    }),
  }),
  getDatasetCsvParams: t.Object({
    dataset_identifier: t.String({ title: 'Id', description: 'The ID of the dataset' }),
  }),
  getDatasetCsvQuery: t.Object({
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      }),
    ),
  }),
  getDatasetJSONLParams: t.Object({
    dataset_identifier: t.String({ title: 'Id', description: 'The ID of the dataset' }),
  }),
  getDatasetJSONLQuery: t.Object({
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      }),
    ),
  }),
  getDatasetJSONLOpenAIFineTuningParams: t.Object({
    dataset_identifier: t.String({ title: 'Id', description: 'The ID of the dataset' }),
  }),
  getDatasetJSONLOpenAIFineTuningQuery: t.Object({
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      }),
    ),
  }),
  getDatasetJSONLOpenAIEvalsParams: t.Object({
    dataset_identifier: t.String({ title: 'Id', description: 'The ID of the dataset' }),
  }),
  getDatasetJSONLOpenAIEvalsQuery: t.Object({
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      }),
    ),
  }),
  listExperimentsParams: t.Object({ dataset_identifier: t.String({ title: 'Dataset ID' }) }),
  listExperimentsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (base64-encoded experiment ID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of experiments to return at a time.',
        default: 50,
      }),
    ),
  }),
  createExperimentParams: t.Object({ dataset_identifier: t.String({ title: 'Dataset ID' }) }),
  getExperimentParams: t.Object({ experiment_id: t.String({ title: 'Experiment Id' }) }),
  deleteExperimentParams: t.Object({ experiment_id: t.String({ title: 'Experiment Id' }) }),
  deleteExperimentQuery: t.Object({
    delete_project: t.Optional(
      t.Boolean({
        title: 'Delete Project',
        description:
          'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
        default: false,
      }),
    ),
  }),
  updateExperimentParams: t.Object({ experiment_id: t.String({ title: 'Experiment ID' }) }),
  getIncompleteExperimentRunsParams: t.Object({
    experiment_id: t.String({ title: 'Experiment Id' }),
  }),
  getIncompleteExperimentRunsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Cursor', description: 'Cursor for pagination' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Maximum number of examples with incomplete runs to return',
        default: 50,
      }),
    ),
  }),
  getExperimentJSONParams: t.Object({ experiment_id: t.String({ title: 'Experiment ID' }) }),
  getExperimentCSVParams: t.Object({ experiment_id: t.String({ title: 'Experiment ID' }) }),
  getExperimentCSVResponse200: t.Unknown(),
  listExperimentTagsParams: t.Object({
    experiment_id: t.String({ title: 'Experiment Id', description: 'The ID of the experiment' }),
  }),
  setExperimentTagParams: t.Object({
    experiment_id: t.String({ title: 'Experiment Id', description: 'The ID of the experiment' }),
  }),
  deleteExperimentTagParams: t.Object({
    experiment_id: t.String({ title: 'Experiment Id', description: 'The ID of the experiment' }),
    tag_identifier: t.String({
      title: 'Tag Identifier',
      description: 'The node ID or name of the tag to remove',
    }),
  }),
  listExperimentRunsParams: t.Object({ experiment_id: t.String({ title: 'Experiment Id' }) }),
  listExperimentRunsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (base64-encoded experiment run ID)',
      }),
    ),
    limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Limit',
        description:
          'The max number of experiment runs to return at a time. If not specified, returns all results.',
      }),
    ),
  }),
  createExperimentRunParams: t.Object({ experiment_id: t.String({ title: 'Experiment Id' }) }),
  getIncompleteExperimentEvaluationsParams: t.Object({
    experiment_id: t.String({ title: 'Experiment Id' }),
  }),
  getIncompleteExperimentEvaluationsQuery: t.Object({
    evaluation_name: t.Optional(
      t.Array(t.String(), {
        title: 'Evaluation Name',
        description: 'Evaluation names to check',
        default: [],
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Cursor', description: 'Cursor for pagination' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Maximum number of runs with incomplete evaluations to return',
        default: 50,
      }),
    ),
  }),
  listProjectTracesParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description: 'The project identifier: either project ID or project name.',
    }),
  }),
  listProjectTracesQuery: t.Object({
    start_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Time',
        description: 'Inclusive lower bound on trace start time (ISO 8601)',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Time',
        description: 'Exclusive upper bound on trace start time (ISO 8601)',
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(['start_time', 'latency_ms'], {
        title: 'Sort',
        description: 'Sort field',
        default: 'start_time',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Order',
        description: 'Sort direction',
        default: 'desc',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 1000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Maximum number of traces to return',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Pagination cursor returned by a previous request',
      }),
    ),
    include_spans: t.Optional(
      t.Boolean({
        title: 'Include Spans',
        description:
          'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
        default: false,
      }),
    ),
    session_identifier: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Session Identifier',
        description:
          'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
      }),
    ),
    error: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Error',
        description:
          'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
        deprecated: true,
      }),
    ),
    min_latency_ms: t.Optional(
      t.Union([t.Number({ minimum: 0 }), t.Null()], {
        title: 'Min Latency Ms',
        description:
          'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
        deprecated: true,
      }),
    ),
    max_latency_ms: t.Optional(
      t.Union([t.Number({ minimum: 0 }), t.Null()], {
        title: 'Max Latency Ms',
        description:
          'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
        deprecated: true,
      }),
    ),
    filter: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Filter',
        description:
          'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
      }),
    ),
  }),
  deleteProjectTracesParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description: 'The project identifier: either project ID or project name.',
    }),
  }),
  deleteProjectTracesQuery: t.Object({
    start_time: t.Date({
      title: 'Start Time',
      description: 'Required inclusive lower bound on trace start time (ISO 8601).',
    }),
    end_time: t.Date({
      title: 'End Time',
      description: 'Required exclusive upper bound on trace start time (ISO 8601).',
    }),
  }),
  annotateTracesQuery: t.Object({
    sync: t.Optional(
      t.Boolean({
        title: 'Sync',
        description: 'If true, fulfill request synchronously.',
        default: false,
      }),
    ),
  }),
  deleteTraceParams: t.Object({
    trace_identifier: t.String({
      title: 'Trace Identifier',
      description: 'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
    }),
  }),
  spanSearchParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  spanSearchQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Pagination cursor: the next_cursor of a previous response with the same sort',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 1000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Maximum number of spans to return',
        default: 100,
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(
        [
          'id',
          'start_time',
          'end_time',
          'latency_ms',
          'name',
          'cumulative_llm_token_count_total',
          'status_code',
        ],
        {
          title: 'Sort',
          description: "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
          default: 'id',
        },
      ),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Order',
        description: 'Sort direction',
        default: 'desc',
      }),
    ),
    start_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Time',
        description: 'Inclusive lower bound time',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Time',
        description: 'Exclusive upper bound time',
      }),
    ),
    trace_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Trace Id',
        description: 'Filter by one or more trace IDs',
      }),
    ),
    span_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Span Id',
        description: 'Filter by one or more span IDs',
      }),
    ),
    parent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Id',
        description: 'Filter by parent span ID. Use "null" to get root spans only.',
      }),
    ),
    name: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Name',
        description: 'Filter by span name(s)',
      }),
    ),
    status_code: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Status Code',
        description: 'Filter by status code(s). Values: OK, ERROR, UNSET',
      }),
    ),
    attribute: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Attribute',
        description:
          'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
      }),
    ),
  }),
  getSpansParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  getSpansQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Pagination cursor: the next_cursor of a previous response with the same sort',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 1000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Maximum number of spans to return',
        default: 100,
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(
        [
          'id',
          'start_time',
          'end_time',
          'latency_ms',
          'name',
          'cumulative_llm_token_count_total',
          'status_code',
        ],
        {
          title: 'Sort',
          description: "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
          default: 'id',
        },
      ),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Order',
        description: 'Sort direction',
        default: 'desc',
      }),
    ),
    start_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Time',
        description: 'Inclusive lower bound time',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Time',
        description: 'Exclusive upper bound time',
      }),
    ),
    trace_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Trace Id',
        description: 'Filter by one or more trace IDs',
      }),
    ),
    span_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Span Id',
        description: 'Filter by one or more span IDs',
      }),
    ),
    parent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Id',
        description: 'Filter by parent span ID. Use "null" to get root spans only.',
      }),
    ),
    name: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Name',
        description: 'Filter by span name(s)',
      }),
    ),
    span_kind: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Span Kind',
        description:
          'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
      }),
    ),
    status_code: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Status Code',
        description: 'Filter by status code(s). Values: OK, ERROR, UNSET',
      }),
    ),
    attribute: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Attribute',
        description:
          'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
      }),
    ),
  }),
  createSpansParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  annotateSpansQuery: t.Object({
    sync: t.Optional(
      t.Boolean({
        title: 'Sync',
        description: 'If true, fulfill request synchronously.',
        default: false,
      }),
    ),
  }),
  getSpanParams: t.Object({
    span_identifier: t.String({
      title: 'Span Identifier',
      description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
    }),
  }),
  deleteSpanParams: t.Object({
    span_identifier: t.String({
      title: 'Span Identifier',
      description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
    }),
  }),
  getPromptsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (base64-encoded prompt ID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of prompts to return at a time.',
        default: 100,
      }),
    ),
  }),
  listPromptVersionsParams: t.Object({
    prompt_identifier: t.String({
      title: 'Prompt Identifier',
      description: 'The identifier of the prompt, i.e. name or ID.',
    }),
  }),
  listPromptVersionsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (base64-encoded promptVersion ID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of prompt versions to return at a time.',
        default: 100,
      }),
    ),
  }),
  createPromptVersionParams: t.Object({
    prompt_identifier: t.String({
      title: 'Prompt Identifier',
      description: 'The identifier of the prompt, i.e. name or ID.',
    }),
  }),
  getPromptVersionByPromptVersionIdParams: t.Object({
    prompt_version_id: t.String({
      title: 'Prompt Version Id',
      description: 'The ID of the prompt version.',
    }),
  }),
  getPromptVersionByTagNameParams: t.Object({
    prompt_identifier: t.String({
      title: 'Prompt Identifier',
      description: 'The identifier of the prompt, i.e. name or ID.',
    }),
    tag_name: t.String({ title: 'Tag Name', description: 'The tag of the prompt version' }),
  }),
  getPromptVersionLatestParams: t.Object({
    prompt_identifier: t.String({
      title: 'Prompt Identifier',
      description: 'The identifier of the prompt, i.e. name or ID.',
    }),
  }),
  getPromptVersionTagsParams: t.Object({
    prompt_version_id: t.String({
      title: 'Prompt Version Id',
      description: 'The ID of the prompt version.',
    }),
  }),
  getPromptVersionTagsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (base64-encoded promptVersionTag ID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of tags to return at a time.',
        default: 100,
      }),
    ),
  }),
  createPromptVersionTagParams: t.Object({
    prompt_version_id: t.String({
      title: 'Prompt Version Id',
      description: 'The ID of the prompt version.',
    }),
  }),
  deletePromptVersionTagParams: t.Object({
    prompt_version_id: t.String({
      title: 'Prompt Version Id',
      description: 'The ID of the prompt version.',
    }),
    tag_name: t.String({ title: 'Tag Name', description: 'The name of the tag to delete.' }),
  }),
  deletePromptParams: t.Object({
    prompt_identifier: t.String({
      title: 'Prompt Identifier',
      description: 'The identifier of the prompt, i.e. name or ID.',
    }),
  }),
  patchPromptParams: t.Object({
    prompt_identifier: t.String({
      title: 'Prompt Identifier',
      description: 'The identifier of the prompt, i.e. name or ID.',
    }),
  }),
  getProjectsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (project ID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of projects to return at a time.',
        default: 100,
      }),
    ),
    include_experiment_projects: t.Optional(
      t.Boolean({
        title: 'Include Experiment Projects',
        description:
          'Include experiment projects in the response. Experiment projects are created from running experiments.',
        default: false,
      }),
    ),
    include_dataset_evaluator_projects: t.Optional(
      t.Boolean({
        title: 'Include Dataset Evaluator Projects',
        description:
          'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
        default: false,
      }),
    ),
    name_contains: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name Contains',
        description: 'Return only projects whose name contains this substring (case-insensitive).',
      }),
    ),
  }),
  getProjectParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  updateProjectParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  deleteProjectParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description:
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
    }),
  }),
  setProjectRetentionPolicyParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description: 'The project identifier: either project ID or project name.',
    }),
  }),
  getCustomModelProvidersQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (custom provider ID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 1000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of custom providers to return at a time (at most 1000).',
        default: 100,
      }),
    ),
  }),
  getSessionParams: t.Object({
    session_identifier: t.String({
      title: 'Session Identifier',
      description: 'The session identifier: either a GlobalID or user-provided session_id string.',
    }),
  }),
  deleteSessionParams: t.Object({
    session_identifier: t.String({
      title: 'Session Identifier',
      description: 'The session identifier: either a GlobalID or user-provided session_id string.',
    }),
  }),
  listProjectSessionsParams: t.Object({
    project_identifier: t.String({
      title: 'Project Identifier',
      description: 'The project identifier: either project ID or project name.',
    }),
  }),
  listProjectSessionsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (session ID)',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of sessions to return at a time.',
        default: 100,
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Order',
        description: "Sort order by ID: 'asc' (ascending) or 'desc' (descending).",
        default: 'asc',
      }),
    ),
    filter: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Filter',
        description:
          'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
      }),
    ),
  }),
  annotateSessionsQuery: t.Object({
    sync: t.Optional(
      t.Boolean({
        title: 'Sync',
        description: 'If true, fulfill request synchronously.',
        default: false,
      }),
    ),
  }),
  annotateSpanDocumentsQuery: t.Object({
    sync: t.Optional(
      t.Boolean({
        title: 'Sync',
        description: 'If set to true, the annotations are inserted synchronously.',
        default: false,
      }),
    ),
  }),
  getUsersQuery: t.Object({
    cursor: t.Optional(
      t.String({ title: 'Cursor', description: 'Cursor for pagination (base64-encoded user ID)' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The max number of users to return at a time.',
        default: 100,
      }),
    ),
  }),
  deleteUserParams: t.Object({
    user_id: t.String({
      title: 'User Id',
      description: "The GlobalID of the user (e.g. 'VXNlcjox').",
    }),
  }),
  getAllUserApiKeysQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for pagination (a UserApiKey GlobalID).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 1000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'The maximum number of API keys to return (at most 1000).',
        default: 100,
      }),
    ),
  }),
  deleteUserApiKeyParams: t.Object({
    api_key_id: t.String({ title: 'Api Key Id', description: 'The GlobalID of the API key.' }),
  }),
  deleteSystemApiKeyParams: t.Object({
    api_key_id: t.String({
      title: 'Api Key Id',
      description: 'The GlobalID of the system API key.',
    }),
  }),
  listAgentSessionsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Opaque pagination cursor.',
      }),
    ),
    limit: t.Optional(
      t.Integer({ maximum: 100, exclusiveMinimum: 0, title: 'Limit', default: 20 }),
    ),
  }),
  getAgentSessionParams: t.Object({ session_id: t.String({ title: 'Session Id' }) }),
  patchAgentSessionParams: t.Object({ session_id: t.String({ title: 'Session Id' }) }),
  listAgentSessionMessagesParams: t.Object({ session_id: t.String({ title: 'Session Id' }) }),
  listAgentSessionMessagesQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Opaque pagination cursor.',
      }),
    ),
    limit: t.Optional(
      t.Integer({ maximum: 1000, exclusiveMinimum: 0, title: 'Limit', default: 100 }),
    ),
  }),
  compactAgentSessionParams: t.Object({ session_id: t.String({ title: 'Session Id' }) }),
  submitAgentSessionToolOutputsParams: t.Object({ session_id: t.String({ title: 'Session Id' }) }),
  submitAgentSessionToolApprovalsParams: t.Object({
    session_id: t.String({ title: 'Session Id' }),
  }),
  agentSessionChatParams: t.Object({ session_id: t.String({ title: 'Session Id' }) }),
  agentSessionChatResponse200: t.Unknown(),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }

import { t } from 'elysia'

export const GoogleApiHttpBodySchema = t.Object(
  {
    contentType: t.Optional(
      t.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: t.Optional(
      t.String({ format: 'byte', description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      }),
    ),
  },
  {
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export const GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema =
  t.Object({
    useElapsedTime: t.Optional(
      t.Boolean({
        description:
          'If true, measurement.elapsed_time is used as the x-axis of each Trials Decay Curve. Otherwise, Measurement.steps will be used as the x-axis.',
      }),
    ),
  })

export const GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema = t.Object(
  {
    useElapsedTime: t.Optional(
      t.Boolean({
        description:
          "If true, the median automated stopping rule applies to measurement.use_elapsed_time, which means the elapsed_time field of the current trial's latest measurement is used to compute the median objective value for each completed trial.",
      }),
    ),
  },
  {
    description:
      "The median automated stopping rule stops a pending trial if the trial's best objective_value is strictly below the median 'performance' of all completed trials reported up to the trial's last measurement. Currently, 'performance' refers to the running average of the objective values reported by the trial in each measurement.",
  },
)

export const GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema = t.Object(
  {
    objectiveValue: t.Optional(
      t.Number({ format: 'double', description: 'The objective value at this training step.' }),
    ),
    trainingStep: t.Optional(
      t.String({ description: 'The global training step for this metric.' }),
    ),
  },
  { description: 'An observed value of a metric.' },
)

export const GoogleCloudMlV1MeasurementMetricSchema = t.Object(
  {
    metric: t.Optional(t.String({ description: 'Required. Metric name.' })),
    value: t.Optional(
      t.Number({ format: 'double', description: 'Required. The value for this metric.' }),
    ),
  },
  { description: 'A message representing a metric in the measurement.' },
)

export const GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema = t.Object({
  values: t.Optional(
    t.Array(t.String(), {
      description: 'Must be specified if type is `CATEGORICAL`. The list of possible categories.',
    }),
  ),
})

export const GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema = t.Object({
  values: t.Optional(
    t.Array(t.Number({ format: 'double' }), {
      description:
        'Must be specified if type is `DISCRETE`. A list of feasible points. The list should be in strictly increasing order. For instance, this parameter might have possible settings of 1.5, 2.5, and 4.0. This list should not contain more than 1,000 values.',
    }),
  ),
})

export const GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema = t.Object({
  maxValue: t.Optional(
    t.Number({
      format: 'double',
      description: 'Must be specified if type is `DOUBLE`. Maximum value of the parameter.',
    }),
  ),
  minValue: t.Optional(
    t.Number({
      format: 'double',
      description: 'Must be specified if type is `DOUBLE`. Minimum value of the parameter.',
    }),
  ),
})

export const GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema = t.Object({
  maxValue: t.Optional(
    t.String({
      description: 'Must be specified if type is `INTEGER`. Maximum value of the parameter.',
    }),
  ),
  minValue: t.Optional(
    t.String({
      description: 'Must be specified if type is `INTEGER`. Minimum value of the parameter.',
    }),
  ),
})

export const GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema =
  t.Object(
    {
      values: t.Optional(
        t.Array(t.String(), {
          description:
            "Matches values of the parent parameter with type 'CATEGORICAL'. All values must exist in `categorical_value_spec` of parent parameter.",
        }),
      ),
    },
    { description: 'Represents the spec to match categorical values from parent parameter.' },
  )

export const GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema =
  t.Object(
    {
      values: t.Optional(
        t.Array(t.Number({ format: 'double' }), {
          description:
            "Matches values of the parent parameter with type 'DISCRETE'. All values must exist in `discrete_value_spec` of parent parameter.",
        }),
      ),
    },
    { description: 'Represents the spec to match discrete values from parent parameter.' },
  )

export const GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema = t.Object(
  {
    values: t.Optional(
      t.Array(t.String(), {
        description:
          "Matches values of the parent parameter with type 'INTEGER'. All values must lie in `integer_value_spec` of parent parameter.",
      }),
    ),
  },
  { description: 'Represents the spec to match integer values from parent parameter.' },
)

export const GoogleCloudMlV1StudyConfigMetricSpecSchema = t.Object(
  {
    goal: t.Optional(
      t.UnionEnum(['GOAL_TYPE_UNSPECIFIED', 'MAXIMIZE', 'MINIMIZE'], {
        description: 'Required. The optimization goal of the metric.',
        default: undefined,
      }),
    ),
    metric: t.Optional(t.String({ description: 'Required. The name of the metric.' })),
  },
  { description: 'Represents a metric to optimize.' },
)

export const GoogleCloudMlV1StudyConfigParameterSpecSchema = t.Recursive((Self) =>
  t.Object(
    {
      categoricalValueSpec: t.Optional(
        GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema,
      ),
      childParameterSpecs: t.Optional(
        t.Array(Self, {
          description:
            "A child node is active if the parameter's value matches the child node's matching_parent_values. If two items in child_parameter_specs have the same name, they must have disjoint matching_parent_values.",
        }),
      ),
      discreteValueSpec: t.Optional(GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema),
      doubleValueSpec: t.Optional(GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema),
      integerValueSpec: t.Optional(GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema),
      parameter: t.Optional(
        t.String({
          description: 'Required. The parameter name must be unique amongst all ParameterSpecs.',
        }),
      ),
      parentCategoricalValues: t.Optional(
        GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema,
      ),
      parentDiscreteValues: t.Optional(
        GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema,
      ),
      parentIntValues: t.Optional(
        GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema,
      ),
      scaleType: t.Optional(
        t.UnionEnum(
          [
            'SCALE_TYPE_UNSPECIFIED',
            'UNIT_LINEAR_SCALE',
            'UNIT_LOG_SCALE',
            'UNIT_REVERSE_LOG_SCALE',
          ],
          {
            description:
              'How the parameter should be scaled. Leave unset for categorical parameters.',
            default: undefined,
          },
        ),
      ),
      type: t.Optional(
        t.UnionEnum(
          ['PARAMETER_TYPE_UNSPECIFIED', 'DOUBLE', 'INTEGER', 'CATEGORICAL', 'DISCRETE'],
          { description: 'Required. The type of the parameter.', default: undefined },
        ),
      ),
    },
    { description: 'Represents a single parameter to optimize.' },
  ),
)

export const GoogleCloudMlV1TrialParameterSchema = t.Object(
  {
    floatValue: t.Optional(
      t.Number({
        format: 'double',
        description: 'Must be set if ParameterType is DOUBLE or DISCRETE.',
      }),
    ),
    intValue: t.Optional(t.String({ description: 'Must be set if ParameterType is INTEGER' })),
    parameter: t.Optional(t.String({ description: 'The name of the parameter.' })),
    stringValue: t.Optional(
      t.String({ description: 'Must be set if ParameterTypeis CATEGORICAL' }),
    ),
  },
  {
    description:
      'A message representing a parameter to be tuned. Contains the name of the parameter and the suggested value to use for this trial.',
  },
)

export const GoogleCloudMlV1AcceleratorConfigSchema = t.Object(
  {
    count: t.Optional(
      t.String({
        description: 'The number of accelerators to attach to each machine running the job.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'ACCELERATOR_TYPE_UNSPECIFIED',
          'NVIDIA_TESLA_K80',
          'NVIDIA_TESLA_P100',
          'NVIDIA_TESLA_V100',
          'NVIDIA_TESLA_P4',
          'NVIDIA_TESLA_T4',
          'NVIDIA_TESLA_A100',
          'TPU_V2',
          'TPU_V3',
          'TPU_V2_POD',
          'TPU_V3_POD',
          'TPU_V4_POD',
        ],
        { description: 'The type of accelerator to use.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a hardware accelerator request config. Note that the AcceleratorConfig can be used in both Jobs and Versions. Learn more about [accelerators for training](/ml-engine/docs/using-gpus) and [accelerators for online prediction](/ml-engine/docs/machine-types-online-prediction#gpus).',
  },
)

export const GoogleCloudMlV1MeasurementSchema = t.Object(
  {
    elapsedTime: t.Optional(
      t.String({
        description:
          'Output only. Time that the trial has been running at the point of this measurement.',
      }),
    ),
    metrics: t.Optional(
      t.Array(GoogleCloudMlV1MeasurementMetricSchema, {
        description: 'Provides a list of metrics that act as inputs into the objective function.',
      }),
    ),
    stepCount: t.Optional(
      t.String({
        description:
          'The number of steps a machine learning model has been trained for. Must be non-negative.',
      }),
    ),
  },
  { description: 'A message representing a measurement.' },
)

export const GoogleCloudMlV1AddTrialMeasurementRequestSchema = t.Object(
  { measurement: t.Optional(GoogleCloudMlV1MeasurementSchema) },
  { description: 'The request message for the AddTrialMeasurement service method.' },
)

export const GoogleCloudMlV1MetricSpecSchema = t.Object(
  {
    name: t.Optional(
      t.UnionEnum(['METRIC_NAME_UNSPECIFIED', 'CPU_USAGE', 'GPU_DUTY_CYCLE'], {
        description: 'metric name.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Target specifies the target value for the given metric; once real metric deviates from the threshold by a certain percentage, the node count changes.',
      }),
    ),
  },
  {
    description:
      'MetricSpec contains the specifications to use to calculate the desired nodes count when autoscaling is enabled.',
  },
)

export const GoogleCloudMlV1AutoScalingSchema = t.Object(
  {
    maxNodes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of nodes to scale this model under load. The actual value will depend on resource quota and availability.',
      }),
    ),
    metrics: t.Optional(
      t.Array(GoogleCloudMlV1MetricSpecSchema, {
        description:
          'MetricSpec contains the specifications to use to calculate the desired nodes count.',
      }),
    ),
    minNodes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Optional. The minimum number of nodes to allocate for this model. These nodes are always up, starting from the time the model is deployed. Therefore, the cost of operating this model will be at least `rate` * `min_nodes` * number of hours since last billing cycle, where `rate` is the cost per node-hour as documented in the [pricing guide](/ml-engine/docs/pricing), even if no predictions are performed. There is additional cost for each prediction performed. Unlike manual scaling, if the load gets too heavy for the nodes that are up, the service will automatically add nodes to handle the increased load as well as scale back as traffic drops, always maintaining at least `min_nodes`. You will be charged for the time in which additional nodes are used. If `min_nodes` is not specified and AutoScaling is used with a [legacy (MLS1) machine type](/ml-engine/docs/machine-types-online-prediction), `min_nodes` defaults to 0, in which case, when traffic to a model stops (and after a cool-down period), nodes will be shut down and no charges will be incurred until traffic to the model resumes. If `min_nodes` is not specified and AutoScaling is used with a [Compute Engine (N1) machine type](/ml-engine/docs/machine-types-online-prediction), `min_nodes` defaults to 1. `min_nodes` must be at least 1 for use with a Compute Engine machine type. You can set `min_nodes` when creating the model version, and you can also update `min_nodes` for an existing version: update_body.json: { 'autoScaling': { 'minNodes': 5 } } HTTP request: PATCH https://ml.googleapis.com/v1/{name=projects/*/models/*/versions/*}?update_mask=autoScaling.minNodes -d @./update_body.json ",
      }),
    ),
  },
  { description: 'Options for automatically scaling a model.' },
)

export const GoogleCloudMlV1AutomatedStoppingConfigSchema = t.Object(
  {
    decayCurveStoppingConfig: t.Optional(
      GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema,
    ),
    medianAutomatedStoppingConfig: t.Optional(
      GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema,
    ),
  },
  {
    description:
      'Configuration for Automated Early Stopping of Trials. If no implementation_config is set, automated early stopping will not be run.',
  },
)

export const GoogleCloudMlV1BuiltInAlgorithmOutputSchema = t.Object(
  {
    framework: t.Optional(
      t.String({ description: 'Framework on which the built-in algorithm was trained.' }),
    ),
    modelPath: t.Optional(
      t.String({
        description:
          "The Cloud Storage path to the `model/` directory where the training job saves the trained model. Only set for successful jobs that don't use hyperparameter tuning.",
      }),
    ),
    pythonVersion: t.Optional(
      t.String({ description: 'Python version on which the built-in algorithm was trained.' }),
    ),
    runtimeVersion: t.Optional(
      t.String({
        description: 'AI Platform runtime version on which the built-in algorithm was trained.',
      }),
    ),
  },
  { description: 'Represents output related to a built-in algorithm Job.' },
)

export const GoogleCloudMlV1CancelJobRequestSchema = t.Object(
  {},
  { description: 'Request message for the CancelJob method.' },
)

export const GoogleCloudMlV1CapabilitySchema = t.Object({
  availableAccelerators: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'ACCELERATOR_TYPE_UNSPECIFIED',
          'NVIDIA_TESLA_K80',
          'NVIDIA_TESLA_P100',
          'NVIDIA_TESLA_V100',
          'NVIDIA_TESLA_P4',
          'NVIDIA_TESLA_T4',
          'NVIDIA_TESLA_A100',
          'TPU_V2',
          'TPU_V3',
          'TPU_V2_POD',
          'TPU_V3_POD',
          'TPU_V4_POD',
        ],
        { default: undefined },
      ),
      { description: 'Available accelerators for the capability.' },
    ),
  ),
  type: t.Optional(
    t.UnionEnum(['TYPE_UNSPECIFIED', 'TRAINING', 'BATCH_PREDICTION', 'ONLINE_PREDICTION'], {
      default: undefined,
    }),
  ),
})

export const GoogleCloudMlV1CheckTrialEarlyStoppingStateMetatdataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The time at which the operation was submitted.' }),
    ),
    study: t.Optional(
      t.String({ description: 'The name of the study that the trial belongs to.' }),
    ),
    trial: t.Optional(t.String({ description: 'The trial name.' })),
  },
  {
    description:
      'This message will be placed in the metadata field of a google.longrunning.Operation associated with a CheckTrialEarlyStoppingState request.',
  },
)

export const GoogleCloudMlV1CheckTrialEarlyStoppingStateRequestSchema = t.Object(
  {},
  { description: 'The request message for the CheckTrialEarlyStoppingState service method.' },
)

export const GoogleCloudMlV1CheckTrialEarlyStoppingStateResponseSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({ description: 'The time at which operation processing completed.' }),
    ),
    shouldStop: t.Optional(t.Boolean({ description: 'True if the Trial should stop.' })),
    startTime: t.Optional(
      t.String({ description: 'The time at which the operation was started.' }),
    ),
  },
  {
    description:
      'The message will be placed in the response field of a completed google.longrunning.Operation associated with a CheckTrialEarlyStoppingState request.',
  },
)

export const GoogleCloudMlV1CompleteTrialRequestSchema = t.Object(
  {
    finalMeasurement: t.Optional(GoogleCloudMlV1MeasurementSchema),
    infeasibleReason: t.Optional(
      t.String({
        description:
          'Optional. A human readable reason why the trial was infeasible. This should only be provided if `trial_infeasible` is true.',
      }),
    ),
    trialInfeasible: t.Optional(
      t.Boolean({
        description:
          'Optional. True if the trial cannot be run with the given Parameter, and final_measurement will be ignored.',
      }),
    ),
  },
  { description: 'The request message for the CompleteTrial service method.' },
)

export const GoogleCloudMlV1ConfigSchema = t.Object({
  tpuServiceAccount: t.Optional(
    t.String({ description: 'The service account Cloud ML uses to run on TPU node.' }),
  ),
})

export const GoogleCloudMlV1ContainerPortSchema = t.Object(
  {
    containerPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of the port to expose on the container. This must be a valid port number: 0 < PORT_NUMBER < 65536.',
      }),
    ),
  },
  {
    description:
      'Represents a network port in a single container. This message is a subset of the [Kubernetes ContainerPort v1 core specification](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#containerport-v1-core).',
  },
)

export const GoogleCloudMlV1EnvVarSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Name of the environment variable. Must be a [valid C identifier](https://github.com/kubernetes/kubernetes/blob/v1.18.8/staging/src/k8s.io/apimachinery/pkg/util/validation/validation.go#L258) and must not begin with the prefix `AIP_`.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Value of the environment variable. Defaults to an empty string. In this field, you can reference [environment variables set by AI Platform Prediction](/ai-platform/prediction/docs/custom-container-requirements#aip-variables) and environment variables set earlier in the same env field as where this message occurs. You cannot reference environment variables set in the Docker image. In order for environment variables to be expanded, reference them by using the following syntax: $(VARIABLE_NAME) Note that this differs from Bash variable expansion, which does not use parentheses. If a variable cannot be resolved, the reference in the input string is used unchanged. To avoid variable expansion, you can escape this syntax with `$$`; for example: $$(VARIABLE_NAME)',
      }),
    ),
  },
  {
    description:
      'Represents an environment variable to be made available in a container. This message is a subset of the [Kubernetes EnvVar v1 core specification](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#envvar-v1-core).',
  },
)

export const GoogleCloudMlV1ContainerSpecSchema = t.Object(
  {
    args: t.Optional(
      t.Array(t.String(), {
        description:
          "Immutable. Specifies arguments for the command that runs when the container starts. This overrides the container's [`CMD`](https://docs.docker.com/engine/reference/builder/#cmd). Specify this field as an array of executable and arguments, similar to a Docker `CMD`'s \"default parameters\" form. If you don't specify this field but do specify the command field, then the command from the `command` field runs without any additional arguments. See the [Kubernetes documentation about how the `command` and `args` fields interact with a container's `ENTRYPOINT` and `CMD`](https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#notes). If you don't specify this field and don't specify the `commmand` field, then the container's [`ENTRYPOINT`](https://docs.docker.com/engine/reference/builder/#cmd) and `CMD` determine what runs based on their default behavior. See the [Docker documentation about how `CMD` and `ENTRYPOINT` interact](https://docs.docker.com/engine/reference/builder/#understand-how-cmd-and-entrypoint-interact). In this field, you can reference [environment variables set by AI Platform Prediction](/ai-platform/prediction/docs/custom-container-requirements#aip-variables) and environment variables set in the env field. You cannot reference environment variables set in the Docker image. In order for environment variables to be expanded, reference them by using the following syntax: $( VARIABLE_NAME) Note that this differs from Bash variable expansion, which does not use parentheses. If a variable cannot be resolved, the reference in the input string is used unchanged. To avoid variable expansion, you can escape this syntax with `$$`; for example: $$(VARIABLE_NAME) This field corresponds to the `args` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).",
      }),
    ),
    command: t.Optional(
      t.Array(t.String(), {
        description:
          "Immutable. Specifies the command that runs when the container starts. This overrides the container's [`ENTRYPOINT`](https://docs.docker.com/engine/reference/builder/#entrypoint). Specify this field as an array of executable and arguments, similar to a Docker `ENTRYPOINT`'s \"exec\" form, not its \"shell\" form. If you do not specify this field, then the container's `ENTRYPOINT` runs, in conjunction with the args field or the container's [`CMD`](https://docs.docker.com/engine/reference/builder/#cmd), if either exists. If this field is not specified and the container does not have an `ENTRYPOINT`, then refer to the [Docker documentation about how `CMD` and `ENTRYPOINT` interact](https://docs.docker.com/engine/reference/builder/#understand-how-cmd-and-entrypoint-interact). If you specify this field, then you can also specify the `args` field to provide additional arguments for this command. However, if you specify this field, then the container's `CMD` is ignored. See the [Kubernetes documentation about how the `command` and `args` fields interact with a container's `ENTRYPOINT` and `CMD`](https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#notes). In this field, you can reference [environment variables set by AI Platform Prediction](/ai-platform/prediction/docs/custom-container-requirements#aip-variables) and environment variables set in the env field. You cannot reference environment variables set in the Docker image. In order for environment variables to be expanded, reference them by using the following syntax: $( VARIABLE_NAME) Note that this differs from Bash variable expansion, which does not use parentheses. If a variable cannot be resolved, the reference in the input string is used unchanged. To avoid variable expansion, you can escape this syntax with `$$`; for example: $$(VARIABLE_NAME) This field corresponds to the `command` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).",
      }),
    ),
    env: t.Optional(
      t.Array(GoogleCloudMlV1EnvVarSchema, {
        description:
          'Immutable. List of environment variables to set in the container. After the container starts running, code running in the container can read these environment variables. Additionally, the command and args fields can reference these variables. Later entries in this list can also reference earlier entries. For example, the following example sets the variable `VAR_2` to have the value `foo bar`: ```json [ { "name": "VAR_1", "value": "foo" }, { "name": "VAR_2", "value": "$(VAR_1) bar" } ] ``` If you switch the order of the variables in the example, then the expansion does not occur. This field corresponds to the `env` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).',
      }),
    ),
    image: t.Optional(
      t.String({
        description:
          "URI of the Docker image to be used as the custom container for serving predictions. This URI must identify [an image in Artifact Registry](/artifact-registry/docs/overview) and begin with the hostname `{REGION}-docker.pkg.dev`, where `{REGION}` is replaced by the region that matches AI Platform Prediction [regional endpoint](/ai-platform/prediction/docs/regional-endpoints) that you are using. For example, if you are using the `us-central1-ml.googleapis.com` endpoint, then this URI must begin with `us-central1-docker.pkg.dev`. To use a custom container, the [AI Platform Google-managed service account](/ai-platform/prediction/docs/custom-service-account#default) must have permission to pull (read) the Docker image at this URI. The AI Platform Google-managed service account has the following format: `service-{PROJECT_NUMBER}@cloud-ml.google.com.iam.gserviceaccount.com` {PROJECT_NUMBER} is replaced by your Google Cloud project number. By default, this service account has necessary permissions to pull an Artifact Registry image in the same Google Cloud project where you are using AI Platform Prediction. In this case, no configuration is necessary. If you want to use an image from a different Google Cloud project, learn how to [grant the Artifact Registry Reader (roles/artifactregistry.reader) role for a repository](/artifact-registry/docs/access-control#grant-repo) to your projet's AI Platform Google-managed service account. To learn about the requirements for the Docker image itself, read [Custom container requirements](/ai-platform/prediction/docs/custom-container-requirements).",
      }),
    ),
    ports: t.Optional(
      t.Array(GoogleCloudMlV1ContainerPortSchema, {
        description:
          'Immutable. List of ports to expose from the container. AI Platform Prediction sends any prediction requests that it receives to the first port on this list. AI Platform Prediction also sends [liveness and health checks](/ai-platform/prediction/docs/custom-container-requirements#health) to this port. If you do not specify this field, it defaults to following value: ```json [ { "containerPort": 8080 } ] ``` AI Platform Prediction does not use ports other than the first one listed. This field corresponds to the `ports` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).',
      }),
    ),
  },
  {
    description:
      'Specification of a custom container for serving predictions. This message is a subset of the [Kubernetes Container v1 core specification](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).',
  },
)

export const GoogleCloudMlV1DiskConfigSchema = t.Object(
  {
    bootDiskSizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Size in GB of the boot disk (default is 100GB).',
      }),
    ),
    bootDiskType: t.Optional(
      t.String({
        description:
          'Type of the boot disk (default is "pd-ssd"). Valid values: "pd-ssd" (Persistent Disk Solid State Drive) or "pd-standard" (Persistent Disk Hard Disk Drive).',
      }),
    ),
  },
  { description: 'Represents the config of disk options.' },
)

export const GoogleCloudMlV1EncryptionConfigSchema = t.Object(
  {
    kmsKeyName: t.Optional(
      t.String({
        description:
          'The Cloud KMS resource identifier of the customer-managed encryption key used to protect a resource, such as a training job. It has the following format: `projects/{PROJECT_ID}/locations/{REGION}/keyRings/{KEY_RING_NAME}/cryptoKeys/{KEY_NAME}`',
      }),
    ),
  },
  {
    description:
      'Represents a custom encryption key configuration that can be applied to a resource.',
  },
)

export const GoogleCloudMlV1ExplainRequestSchema = t.Object(
  { httpBody: t.Optional(GoogleApiHttpBodySchema) },
  { description: 'Request for explanations to be issued against a trained model.' },
)

export const GoogleCloudMlV1IntegratedGradientsAttributionSchema = t.Object(
  {
    numIntegralSteps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of steps for approximating the path integral. A good value to start is 50 and gradually increase until the sum to diff property is met within the desired error range.',
      }),
    ),
  },
  {
    description:
      "Attributes credit by computing the Aumann-Shapley value taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1703.01365",
  },
)

export const GoogleCloudMlV1SampledShapleyAttributionSchema = t.Object(
  {
    numPaths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of feature permutations to consider when approximating the Shapley values.',
      }),
    ),
  },
  {
    description:
      'An attribution method that approximates Shapley values for features that contribute to the label being predicted. A sampling strategy is used to approximate the value rather than considering all subsets of features.',
  },
)

export const GoogleCloudMlV1XraiAttributionSchema = t.Object(
  {
    numIntegralSteps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of steps for approximating the path integral. A good value to start is 50 and gradually increase until the sum to diff property is met within the desired error range.',
      }),
    ),
  },
  {
    description:
      "Attributes credit by computing the XRAI taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1906.02825 Currently only implemented for models with natural image inputs.",
  },
)

export const GoogleCloudMlV1ExplanationConfigSchema = t.Object(
  {
    integratedGradientsAttribution: t.Optional(GoogleCloudMlV1IntegratedGradientsAttributionSchema),
    sampledShapleyAttribution: t.Optional(GoogleCloudMlV1SampledShapleyAttributionSchema),
    xraiAttribution: t.Optional(GoogleCloudMlV1XraiAttributionSchema),
  },
  {
    description:
      'Message holding configuration options for explaining model predictions. There are three feature attribution methods supported for TensorFlow models: integrated gradients, sampled Shapley, and XRAI. [Learn more about feature attributions.](/ai-platform/prediction/docs/ai-explanations/overview)',
  },
)

export const GoogleCloudMlV1GetConfigResponseSchema = t.Object(
  {
    config: t.Optional(GoogleCloudMlV1ConfigSchema),
    serviceAccount: t.Optional(
      t.String({
        description: 'The service account Cloud ML uses to access resources in the project.',
      }),
    ),
    serviceAccountProject: t.Optional(
      t.String({ description: 'The project number for `service_account`.' }),
    ),
  },
  { description: 'Returns service account information associated with a project.' },
)

export const GoogleCloudMlV1HyperparameterOutputSchema = t.Object(
  {
    allMetrics: t.Optional(
      t.Array(GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema, {
        description:
          'All recorded object metrics for this trial. This field is not currently populated.',
      }),
    ),
    builtInAlgorithmOutput: t.Optional(GoogleCloudMlV1BuiltInAlgorithmOutputSchema),
    endTime: t.Optional(t.String({ description: 'Output only. End time for the trial.' })),
    finalMetric: t.Optional(GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema),
    hyperparameters: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The hyperparameters given to this trial.' }),
    ),
    isTrialStoppedEarly: t.Optional(
      t.Boolean({ description: 'True if the trial is stopped early.' }),
    ),
    startTime: t.Optional(t.String({ description: 'Output only. Start time for the trial.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'QUEUED',
          'PREPARING',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'CANCELLING',
          'CANCELLED',
        ],
        { description: 'Output only. The detailed state of the trial.', default: undefined },
      ),
    ),
    trialId: t.Optional(t.String({ description: 'The trial id for these results.' })),
    webAccessUris: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "URIs for accessing [interactive shells](https://cloud.google.com/ai-platform/training/docs/monitor-debug-interactive-shell) (one URI for each training node). Only available if this trial is part of a hyperparameter tuning job and the job's training_input.enable_web_access is `true`. The keys are names of each node in the training job; for example, `master-replica-0` for the master node, `worker-replica-0` for the first worker, and `ps-replica-0` for the first parameter server. The values are the URIs for each node's interactive shell.",
      }),
    ),
  },
  {
    description:
      'Represents the result of a single hyperparameter tuning trial from a training job. The TrainingOutput object that is returned on successful completion of a training job with hyperparameter tuning includes a list of HyperparameterOutput objects, one for each successful trial.',
  },
)

export const GoogleCloudMlV1ParameterSpecSchema = t.Object(
  {
    categoricalValues: t.Optional(
      t.Array(t.String(), {
        description: 'Required if type is `CATEGORICAL`. The list of possible categories.',
      }),
    ),
    discreteValues: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description:
          'Required if type is `DISCRETE`. A list of feasible points. The list should be in strictly increasing order. For instance, this parameter might have possible settings of 1.5, 2.5, and 4.0. This list should not contain more than 1,000 values.',
      }),
    ),
    maxValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required if type is `DOUBLE` or `INTEGER`. This field should be unset if type is `CATEGORICAL`. This value should be integers if type is `INTEGER`.',
      }),
    ),
    minValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required if type is `DOUBLE` or `INTEGER`. This field should be unset if type is `CATEGORICAL`. This value should be integers if type is INTEGER.',
      }),
    ),
    parameterName: t.Optional(
      t.String({
        description:
          'Required. The parameter name must be unique amongst all ParameterConfigs in a HyperparameterSpec message. E.g., "learning_rate".',
      }),
    ),
    scaleType: t.Optional(
      t.UnionEnum(['NONE', 'UNIT_LINEAR_SCALE', 'UNIT_LOG_SCALE', 'UNIT_REVERSE_LOG_SCALE'], {
        description:
          'Optional. How the parameter should be scaled to the hypercube. Leave unset for categorical parameters. Some kind of scaling is strongly recommended for real or integral parameters (e.g., `UNIT_LINEAR_SCALE`).',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['PARAMETER_TYPE_UNSPECIFIED', 'DOUBLE', 'INTEGER', 'CATEGORICAL', 'DISCRETE'], {
        description: 'Required. The type of the parameter.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a single hyperparameter to optimize.' },
)

export const GoogleCloudMlV1HyperparameterSpecSchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(['ALGORITHM_UNSPECIFIED', 'GRID_SEARCH', 'RANDOM_SEARCH'], {
        description:
          'Optional. The search algorithm specified for the hyperparameter tuning job. Uses the default AI Platform hyperparameter tuning algorithm if unspecified.',
        default: undefined,
      }),
    ),
    enableTrialEarlyStopping: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates if the hyperparameter tuning job enables auto trial early stopping.',
      }),
    ),
    goal: t.Optional(
      t.UnionEnum(['GOAL_TYPE_UNSPECIFIED', 'MAXIMIZE', 'MINIMIZE'], {
        description:
          'Required. The type of goal to use for tuning. Available types are `MAXIMIZE` and `MINIMIZE`. Defaults to `MAXIMIZE`.',
        default: undefined,
      }),
    ),
    hyperparameterMetricTag: t.Optional(
      t.String({
        description:
          'Optional. The TensorFlow summary tag name to use for optimizing trials. For current versions of TensorFlow, this tag name should exactly match what is shown in TensorBoard, including all scopes. For versions of TensorFlow prior to 0.12, this should be only the tag passed to tf.Summary. By default, "training/hptuning/metric" will be used.',
      }),
    ),
    maxFailedTrials: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of failed trials that need to be seen before failing the hyperparameter tuning job. You can specify this field to override the default failing criteria for AI Platform hyperparameter tuning jobs. Defaults to zero, which means the service decides when a hyperparameter job should fail.',
      }),
    ),
    maxParallelTrials: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of training trials to run concurrently. You can reduce the time it takes to perform hyperparameter tuning by adding trials in parallel. However, each trail only benefits from the information gained in completed trials. That means that a trial does not get access to the results of trials running at the same time, which could reduce the quality of the overall optimization. Each trial will use the same scale tier and machine types. Defaults to one.',
      }),
    ),
    maxTrials: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. How many training trials should be attempted to optimize the specified hyperparameters. Defaults to one.',
      }),
    ),
    params: t.Optional(
      t.Array(GoogleCloudMlV1ParameterSpecSchema, {
        description: 'Required. The set of parameters to tune.',
      }),
    ),
    resumePreviousJobId: t.Optional(
      t.String({
        description:
          'Optional. The prior hyperparameter tuning job id that users hope to continue with. The job id will be used to find the corresponding vizier study guid and resume the study.',
      }),
    ),
  },
  { description: 'Represents a set of hyperparameters to optimize.' },
)

export const GoogleCloudMlV1PredictionInputSchema = t.Object(
  {
    batchSize: t.Optional(
      t.String({
        description:
          'Optional. Number of records per batch, defaults to 64. The service will buffer batch_size number of records in memory before invoking one Tensorflow prediction call internally. So take the record size and memory available into consideration when setting this parameter.',
      }),
    ),
    dataFormat: t.Optional(
      t.UnionEnum(
        ['DATA_FORMAT_UNSPECIFIED', 'JSON', 'TEXT', 'TF_RECORD', 'TF_RECORD_GZIP', 'CSV'],
        { description: 'Required. The format of the input data files.', default: undefined },
      ),
    ),
    inputPaths: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The Cloud Storage location of the input data files. May contain wildcards.',
      }),
    ),
    maxWorkerCount: t.Optional(
      t.String({
        description:
          'Optional. The maximum number of workers to be used for parallel processing. Defaults to 10 if not specified.',
      }),
    ),
    modelName: t.Optional(
      t.String({
        description:
          'Use this field if you want to use the default version for the specified model. The string must use the following format: `"projects/YOUR_PROJECT/models/YOUR_MODEL"`',
      }),
    ),
    outputDataFormat: t.Optional(
      t.UnionEnum(
        ['DATA_FORMAT_UNSPECIFIED', 'JSON', 'TEXT', 'TF_RECORD', 'TF_RECORD_GZIP', 'CSV'],
        {
          description: 'Optional. Format of the output data files, defaults to JSON.',
          default: undefined,
        },
      ),
    ),
    outputPath: t.Optional(
      t.String({ description: 'Required. The output Google Cloud Storage location.' }),
    ),
    region: t.Optional(
      t.String({
        description:
          'Required. The Google Compute Engine region to run the prediction job in. See the available regions for AI Platform services.',
      }),
    ),
    runtimeVersion: t.Optional(
      t.String({
        description:
          'Optional. The AI Platform runtime version to use for this batch prediction. If not set, AI Platform will pick the runtime version used during the CreateVersion request for this model version, or choose the latest stable version when model version information is not available such as when the model is specified by uri.',
      }),
    ),
    signatureName: t.Optional(
      t.String({
        description:
          'Optional. The name of the signature defined in the SavedModel to use for this job. Please refer to [SavedModel](https://tensorflow.github.io/serving/serving_basic.html) for information about how to use signatures. Defaults to [DEFAULT_SERVING_SIGNATURE_DEF_KEY](https://www.tensorflow.org/api_docs/python/tf/saved_model/signature_constants) , which is "serving_default".',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Use this field if you want to specify a Google Cloud Storage path for the model to use.',
      }),
    ),
    versionName: t.Optional(
      t.String({
        description:
          'Use this field if you want to specify a version of the model to use. The string is formatted the same way as `model_version`, with the addition of the version information: `"projects/YOUR_PROJECT/models/YOUR_MODEL/versions/YOUR_VERSION"`',
      }),
    ),
  },
  { description: 'Represents input parameters for a prediction job.' },
)

export const GoogleCloudMlV1PredictionOutputSchema = t.Object(
  {
    errorCount: t.Optional(
      t.String({ description: 'The number of data instances which resulted in errors.' }),
    ),
    nodeHours: t.Optional(
      t.Number({ format: 'double', description: 'Node hours used by the batch prediction job.' }),
    ),
    outputPath: t.Optional(
      t.String({
        description: 'The output Google Cloud Storage location provided at the job creation time.',
      }),
    ),
    predictionCount: t.Optional(t.String({ description: 'The number of generated predictions.' })),
  },
  { description: 'Represents results of a prediction job.' },
)

export const GoogleCloudMlV1ReplicaConfigSchema = t.Object(
  {
    acceleratorConfig: t.Optional(GoogleCloudMlV1AcceleratorConfigSchema),
    containerArgs: t.Optional(
      t.Array(t.String(), {
        description:
          'Arguments to the entrypoint command. The following rules apply for container_command and container_args: - If you do not supply command or args: The defaults defined in the Docker image are used. - If you supply a command but no args: The default EntryPoint and the default Cmd defined in the Docker image are ignored. Your command is run without any arguments. - If you supply only args: The default Entrypoint defined in the Docker image is run with the args that you supplied. - If you supply a command and args: The default Entrypoint and the default Cmd defined in the Docker image are ignored. Your command is run with your args. It cannot be set if custom container image is not provided. Note that this field and [TrainingInput.args] are mutually exclusive, i.e., both cannot be set at the same time.',
      }),
    ),
    containerCommand: t.Optional(
      t.Array(t.String(), {
        description:
          "The command with which the replica's custom container is run. If provided, it will override default ENTRYPOINT of the docker image. If not provided, the docker image's ENTRYPOINT is used. It cannot be set if custom container image is not provided. Note that this field and [TrainingInput.args] are mutually exclusive, i.e., both cannot be set at the same time.",
      }),
    ),
    diskConfig: t.Optional(GoogleCloudMlV1DiskConfigSchema),
    imageUri: t.Optional(
      t.String({
        description:
          'The Docker image to run on the replica. This image must be in Container Registry. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
      }),
    ),
    tpuTfVersion: t.Optional(
      t.String({
        description:
          'The AI Platform runtime version that includes a TensorFlow version matching the one used in the custom container. This field is required if the replica is a TPU worker that uses a custom container. Otherwise, do not specify this field. This must be a [runtime version that currently supports training with TPUs](/ml-engine/docs/tensorflow/runtime-version-list#tpu-support). Note that the version of TensorFlow included in a runtime version may differ from the numbering of the runtime version itself, because it may have a different [patch version](https://www.tensorflow.org/guide/version_compat#semantic_versioning_20). In this field, you must specify the runtime version (TensorFlow minor version). For example, if your custom container runs TensorFlow `1.x.y`, specify `1.x`.',
      }),
    ),
  },
  { description: 'Represents the configuration for a replica in a cluster.' },
)

export const GoogleCloudMlV1SchedulingSchema = t.Object(
  {
    maxRunningTime: t.Optional(
      t.String({
        description:
          'Optional. The maximum job running time, expressed in seconds. The field can contain up to nine fractional digits, terminated by `s`. If not specified, this field defaults to `604800s` (seven days). If the training job is still running after this duration, AI Platform Training cancels it. The duration is measured from when the job enters the `RUNNING` state; therefore it does not overlap with the duration limited by Scheduling.max_wait_time. For example, if you want to ensure your job runs for no more than 2 hours, set this field to `7200s` (2 hours * 60 minutes / hour * 60 seconds / minute). If you submit your training job using the `gcloud` tool, you can [specify this field in a `config.yaml` file](/ai-platform/training/docs/training-jobs#formatting_your_configuration_parameters). For example: ```yaml trainingInput: scheduling: maxRunningTime: 7200s ```',
      }),
    ),
    maxWaitTime: t.Optional(
      t.String({
        description:
          "Optional. The maximum job wait time, expressed in seconds. The field can contain up to nine fractional digits, terminated by `s`. If not specified, there is no limit to the wait time. The minimum for this field is `1800s` (30 minutes). If the training job has not entered the `RUNNING` state after this duration, AI Platform Training cancels it. After the job begins running, it can no longer be cancelled due to the maximum wait time. Therefore the duration limited by this field does not overlap with the duration limited by Scheduling.max_running_time. For example, if the job temporarily stops running and retries due to a [VM restart](/ai-platform/training/docs/overview#restarts), this cannot lead to a maximum wait time cancellation. However, independently of this constraint, AI Platform Training might stop a job if there are too many retries due to exhausted resources in a region. The following example describes how you might use this field: To cancel your job if it doesn't start running within 1 hour, set this field to `3600s` (1 hour * 60 minutes / hour * 60 seconds / minute). If the job is still in the `QUEUED` or `PREPARING` state after an hour of waiting, AI Platform Training cancels the job. If you submit your training job using the `gcloud` tool, you can [specify this field in a `config.yaml` file](/ai-platform/training/docs/training-jobs#formatting_your_configuration_parameters). For example: ```yaml trainingInput: scheduling: maxWaitTime: 3600s ```",
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Job scheduling will be based on this priority, which in the range [0, 1000]. The bigger the number, the higher the priority. Default to 0 if not set. If there are multiple jobs requesting same type of accelerators, the high priority job will be scheduled prior to ones with low priority.',
      }),
    ),
  },
  { description: 'All parameters related to scheduling of training jobs.' },
)

export const GoogleCloudMlV1TrainingInputSchema = t.Object(
  {
    args: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional. Command-line arguments passed to the training application when it starts. If your job uses a custom container, then the arguments are passed to the container's `ENTRYPOINT` command.",
      }),
    ),
    enableWebAccess: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether you want AI Platform Training to enable [interactive shell access](https://cloud.google.com/ai-platform/training/docs/monitor-debug-interactive-shell) to training containers. If set to `true`, you can access interactive shells at the URIs given by TrainingOutput.web_access_uris or HyperparameterOutput.web_access_uris (within TrainingOutput.trials).',
      }),
    ),
    encryptionConfig: t.Optional(GoogleCloudMlV1EncryptionConfigSchema),
    evaluatorConfig: t.Optional(GoogleCloudMlV1ReplicaConfigSchema),
    evaluatorCount: t.Optional(
      t.String({
        description:
          'Optional. The number of evaluator replicas to use for the training job. Each replica in the cluster will be of the type specified in `evaluator_type`. This value can only be used when `scale_tier` is set to `CUSTOM`. If you set this value, you must also set `evaluator_type`. The default value is zero.',
      }),
    ),
    evaluatorType: t.Optional(
      t.String({
        description:
          "Optional. Specifies the type of virtual machine to use for your training job's evaluator nodes. The supported values are the same as those described in the entry for `masterType`. This value must be consistent with the category of machine type that `masterType` uses. In other words, both must be Compute Engine machine types or both must be legacy machine types. This value must be present when `scaleTier` is set to `CUSTOM` and `evaluatorCount` is greater than zero.",
      }),
    ),
    hyperparameters: t.Optional(GoogleCloudMlV1HyperparameterSpecSchema),
    jobDir: t.Optional(
      t.String({
        description:
          "Optional. A Google Cloud Storage path in which to store training outputs and other data needed for training. This path is passed to your TensorFlow program as the '--job-dir' command-line argument. The benefit of specifying this field is that Cloud ML validates the path for use in training.",
      }),
    ),
    masterConfig: t.Optional(GoogleCloudMlV1ReplicaConfigSchema),
    masterType: t.Optional(
      t.String({
        description:
          "Optional. Specifies the type of virtual machine to use for your training job's master worker. You must specify this field when `scaleTier` is set to `CUSTOM`. You can use certain Compute Engine machine types directly in this field. See the [list of compatible Compute Engine machine types](/ai-platform/training/docs/machine-types#compute-engine-machine-types). Alternatively, you can use the certain legacy machine types in this field. See the [list of legacy machine types](/ai-platform/training/docs/machine-types#legacy-machine-types). Finally, if you want to use a TPU for training, specify `cloud_tpu` in this field. Learn more about the [special configuration options for training with TPUs](/ai-platform/training/docs/using-tpus#configuring_a_custom_tpu_machine).",
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          'Optional. The full name of the [Compute Engine network](/vpc/docs/vpc) to which the Job is peered. For example, `projects/12345/global/networks/myVPC`. The format of this field is `projects/{project}/global/networks/{network}`, where {project} is a project number (like `12345`) and {network} is network name. Private services access must already be configured for the network. If left unspecified, the Job is not peered with any network. [Learn about using VPC Network Peering.](/ai-platform/training/docs/vpc-peering).',
      }),
    ),
    packageUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The Google Cloud Storage location of the packages with the training program and any additional dependencies. The maximum number of package URIs is 100.',
      }),
    ),
    parameterServerConfig: t.Optional(GoogleCloudMlV1ReplicaConfigSchema),
    parameterServerCount: t.Optional(
      t.String({
        description:
          'Optional. The number of parameter server replicas to use for the training job. Each replica in the cluster will be of the type specified in `parameter_server_type`. This value can only be used when `scale_tier` is set to `CUSTOM`. If you set this value, you must also set `parameter_server_type`. The default value is zero.',
      }),
    ),
    parameterServerType: t.Optional(
      t.String({
        description:
          "Optional. Specifies the type of virtual machine to use for your training job's parameter server. The supported values are the same as those described in the entry for `master_type`. This value must be consistent with the category of machine type that `masterType` uses. In other words, both must be Compute Engine machine types or both must be legacy machine types. This value must be present when `scaleTier` is set to `CUSTOM` and `parameter_server_count` is greater than zero.",
      }),
    ),
    pythonModule: t.Optional(
      t.String({
        description: 'Required. The Python module name to run after installing the packages.',
      }),
    ),
    pythonVersion: t.Optional(
      t.String({
        description:
          "Optional. The version of Python used in training. You must either specify this field or specify `masterConfig.imageUri`. The following Python versions are available: * Python '3.7' is available when `runtime_version` is set to '1.15' or later. * Python '3.5' is available when `runtime_version` is set to a version from '1.4' to '1.14'. * Python '2.7' is available when `runtime_version` is set to '1.15' or earlier. Read more about the Python versions available for [each runtime version](/ml-engine/docs/runtime-version-list).",
      }),
    ),
    region: t.Optional(
      t.String({
        description:
          'Required. The region to run the training job in. See the [available regions](/ai-platform/training/docs/regions) for AI Platform Training.',
      }),
    ),
    runtimeVersion: t.Optional(
      t.String({
        description:
          'Optional. The AI Platform runtime version to use for training. You must either specify this field or specify `masterConfig.imageUri`. For more information, see the [runtime version list](/ai-platform/training/docs/runtime-version-list) and learn [how to manage runtime versions](/ai-platform/training/docs/versioning).',
      }),
    ),
    scaleTier: t.Optional(
      t.UnionEnum(['BASIC', 'STANDARD_1', 'PREMIUM_1', 'BASIC_GPU', 'BASIC_TPU', 'CUSTOM'], {
        description:
          'Required. Specifies the machine types, the number of replicas for workers and parameter servers.',
        default: undefined,
      }),
    ),
    scheduling: t.Optional(GoogleCloudMlV1SchedulingSchema),
    serviceAccount: t.Optional(
      t.String({
        description:
          'Optional. The email address of a service account to use when running the training appplication. You must have the `iam.serviceAccounts.actAs` permission for the specified service account. In addition, the AI Platform Training Google-managed service account must have the `roles/iam.serviceAccountAdmin` role for the specified service account. [Learn more about configuring a service account.](/ai-platform/training/docs/custom-service-account) If not specified, the AI Platform Training Google-managed service account is used by default.',
      }),
    ),
    useChiefInTfConfig: t.Optional(
      t.Boolean({
        description:
          "Optional. Use `chief` instead of `master` in the `TF_CONFIG` environment variable when training with a custom container. Defaults to `false`. [Learn more about this field.](/ai-platform/training/docs/distributed-training-details#chief-versus-master) This field has no effect for training jobs that don't use a custom container.",
      }),
    ),
    workerConfig: t.Optional(GoogleCloudMlV1ReplicaConfigSchema),
    workerCount: t.Optional(
      t.String({
        description:
          'Optional. The number of worker replicas to use for the training job. Each replica in the cluster will be of the type specified in `worker_type`. This value can only be used when `scale_tier` is set to `CUSTOM`. If you set this value, you must also set `worker_type`. The default value is zero.',
      }),
    ),
    workerType: t.Optional(
      t.String({
        description:
          "Optional. Specifies the type of virtual machine to use for your training job's worker nodes. The supported values are the same as those described in the entry for `masterType`. This value must be consistent with the category of machine type that `masterType` uses. In other words, both must be Compute Engine machine types or both must be legacy machine types. If you use `cloud_tpu` for this value, see special instructions for [configuring a custom TPU machine](/ml-engine/docs/tensorflow/using-tpus#configuring_a_custom_tpu_machine). This value must be present when `scaleTier` is set to `CUSTOM` and `workerCount` is greater than zero.",
      }),
    ),
  },
  {
    description:
      'Represents input parameters for a training job. When using the gcloud command to submit your training job, you can specify the input parameters as command-line arguments and/or in a YAML configuration file referenced from the --config command-line argument. For details, see the guide to [submitting a training job](/ai-platform/training/docs/training-jobs).',
  },
)

export const GoogleCloudMlV1TrainingOutputSchema = t.Object(
  {
    builtInAlgorithmOutput: t.Optional(GoogleCloudMlV1BuiltInAlgorithmOutputSchema),
    completedTrialCount: t.Optional(
      t.String({
        description:
          'The number of hyperparameter tuning trials that completed successfully. Only set for hyperparameter tuning jobs.',
      }),
    ),
    consumedMLUnits: t.Optional(
      t.Number({ format: 'double', description: 'The amount of ML units consumed by the job.' }),
    ),
    hyperparameterMetricTag: t.Optional(
      t.String({
        description:
          'The TensorFlow summary tag name used for optimizing hyperparameter tuning trials. See [`HyperparameterSpec.hyperparameterMetricTag`](#HyperparameterSpec.FIELDS.hyperparameter_metric_tag) for more information. Only set for hyperparameter tuning jobs.',
      }),
    ),
    isBuiltInAlgorithmJob: t.Optional(
      t.Boolean({ description: 'Whether this job is a built-in Algorithm job.' }),
    ),
    isHyperparameterTuningJob: t.Optional(
      t.Boolean({ description: 'Whether this job is a hyperparameter tuning job.' }),
    ),
    trials: t.Optional(
      t.Array(GoogleCloudMlV1HyperparameterOutputSchema, {
        description:
          'Results for individual Hyperparameter trials. Only set for hyperparameter tuning jobs.',
      }),
    ),
    webAccessUris: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          "Output only. URIs for accessing [interactive shells](https://cloud.google.com/ai-platform/training/docs/monitor-debug-interactive-shell) (one URI for each training node). Only available if training_input.enable_web_access is `true`. The keys are names of each node in the training job; for example, `master-replica-0` for the master node, `worker-replica-0` for the first worker, and `ps-replica-0` for the first parameter server. The values are the URIs for each node's interactive shell.",
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents results of a training job. Output only.' },
)

export const GoogleCloudMlV1JobSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Output only. When the job was created.' })),
    endTime: t.Optional(
      t.String({ description: 'Output only. When the job processing was completed.' }),
    ),
    errorMessage: t.Optional(
      t.String({ description: 'Output only. The details of a failure or a cancellation.' }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a job from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform job updates in order to avoid race conditions: An `etag` is returned in the response to `GetJob`, and systems are expected to put that etag in the request to `UpdateJob` to ensure that their change will be applied to the same version of the job.',
      }),
    ),
    jobId: t.Optional(t.String({ description: 'Required. The user-specified id of the job.' })),
    jobPosition: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. It's only effect when the job is in QUEUED state. If it's positive, it indicates the job's position in the job scheduler. It's 0 when the job is already scheduled.",
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. One or more labels that you can add, to organize your jobs. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels.',
      }),
    ),
    predictionInput: t.Optional(GoogleCloudMlV1PredictionInputSchema),
    predictionOutput: t.Optional(GoogleCloudMlV1PredictionOutputSchema),
    startTime: t.Optional(
      t.String({ description: 'Output only. When the job processing was started.' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'QUEUED',
          'PREPARING',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'CANCELLING',
          'CANCELLED',
        ],
        { description: 'Output only. The detailed state of a job.', default: undefined },
      ),
    ),
    trainingInput: t.Optional(GoogleCloudMlV1TrainingInputSchema),
    trainingOutput: t.Optional(GoogleCloudMlV1TrainingOutputSchema),
  },
  { description: 'Represents a training or prediction job.' },
)

export const GoogleCloudMlV1ListJobsResponseSchema = t.Object(
  {
    jobs: t.Optional(t.Array(GoogleCloudMlV1JobSchema, { description: 'The list of jobs.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
      }),
    ),
  },
  { description: 'Response message for the ListJobs method.' },
)

export const GoogleCloudMlV1LocationSchema = t.Object({
  capabilities: t.Optional(
    t.Array(GoogleCloudMlV1CapabilitySchema, {
      description: 'Capabilities available in the location.',
    }),
  ),
  name: t.Optional(t.String()),
})

export const GoogleCloudMlV1ListLocationsResponseSchema = t.Object({
  locations: t.Optional(
    t.Array(GoogleCloudMlV1LocationSchema, {
      description: 'Locations where at least one type of CMLE capability is available.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
    }),
  ),
})

export const GoogleCloudMlV1ManualScalingSchema = t.Object(
  {
    nodes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of nodes to allocate for this model. These nodes are always up, starting from the time the model is deployed, so the cost of operating this model will be proportional to `nodes` * number of hours since last billing cycle plus the cost for each prediction performed.',
      }),
    ),
  },
  { description: 'Options for manually scaling a model.' },
)

export const GoogleCloudMlV1RequestLoggingConfigSchema = t.Object(
  {
    bigqueryTableName: t.Optional(
      t.String({
        description:
          'Required. Fully qualified BigQuery table name in the following format: " project_id.dataset_name.table_name" The specified table must already exist, and the "Cloud ML Service Agent" for your project must have permission to write to it. The table must have the following [schema](/bigquery/docs/schemas): Field nameType Mode model STRING REQUIRED model_version STRING REQUIRED time TIMESTAMP REQUIRED raw_data STRING REQUIRED raw_prediction STRING NULLABLE groundtruth STRING NULLABLE ',
      }),
    ),
    samplingPercentage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Percentage of requests to be logged, expressed as a fraction from 0 to 1. For example, if you want to log 10% of requests, enter `0.1`. The sampling window is the lifetime of the model version. Defaults to 0.',
      }),
    ),
  },
  {
    description:
      'Configuration for logging request-response pairs to a BigQuery table. Online prediction requests to a model version and the responses to these requests are converted to raw strings and saved to the specified BigQuery table. Logging is constrained by [BigQuery quotas and limits](/bigquery/quotas). If your project exceeds BigQuery quotas or limits, AI Platform Prediction does not log request-response pairs, but it continues to serve predictions. If you are using [continuous evaluation](/ml-engine/docs/continuous-evaluation/), you do not need to specify this configuration manually. Setting up continuous evaluation automatically enables logging of request-response pairs.',
  },
)

export const GoogleCloudMlV1RouteMapSchema = t.Object(
  {
    health: t.Optional(
      t.String({
        description:
          'HTTP path on the container to send health checkss to. AI Platform Prediction intermittently sends GET requests to this path on the container\'s IP address and port to check that the container is healthy. Read more about [health checks](/ai-platform/prediction/docs/custom-container-requirements#checks). For example, if you set this field to `/bar`, then AI Platform Prediction intermittently sends a GET request to the `/bar` path on the port of your container specified by the first value of Version.container.ports. If you don\'t specify this field, it defaults to the following value: /v1/models/ MODEL/versions/VERSION The placeholders in this value are replaced as follows: * MODEL: The name of the parent Model. This does not include the "projects/PROJECT_ID/models/" prefix that the API returns in output; it is the bare model name, as provided to projects.models.create. * VERSION: The name of the model version. This does not include the "projects/PROJECT_ID /models/MODEL/versions/" prefix that the API returns in output; it is the bare version name, as provided to projects.models.versions.create.',
      }),
    ),
    predict: t.Optional(
      t.String({
        description:
          'HTTP path on the container to send prediction requests to. AI Platform Prediction forwards requests sent using projects.predict to this path on the container\'s IP address and port. AI Platform Prediction then returns the container\'s response in the API response. For example, if you set this field to `/foo`, then when AI Platform Prediction receives a prediction request, it forwards the request body in a POST request to the `/foo` path on the port of your container specified by the first value of Version.container.ports. If you don\'t specify this field, it defaults to the following value: /v1/models/MODEL/versions/VERSION:predict The placeholders in this value are replaced as follows: * MODEL: The name of the parent Model. This does not include the "projects/PROJECT_ID/models/" prefix that the API returns in output; it is the bare model name, as provided to projects.models.create. * VERSION: The name of the model version. This does not include the "projects/PROJECT_ID/models/MODEL/versions/" prefix that the API returns in output; it is the bare version name, as provided to projects.models.versions.create.',
      }),
    ),
  },
  {
    description:
      'Specifies HTTP paths served by a custom container. AI Platform Prediction sends requests to these paths on the container; the custom container must run an HTTP server that responds to these requests with appropriate responses. Read [Custom container requirements](/ai-platform/prediction/docs/custom-container-requirements) for details on how to create your container image to meet these requirements.',
  },
)

export const GoogleCloudMlV1VersionSchema = t.Object(
  {
    acceleratorConfig: t.Optional(GoogleCloudMlV1AcceleratorConfigSchema),
    autoScaling: t.Optional(GoogleCloudMlV1AutoScalingSchema),
    container: t.Optional(GoogleCloudMlV1ContainerSpecSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. The time the version was created.' }),
    ),
    deploymentUri: t.Optional(
      t.String({
        description:
          'The Cloud Storage URI of a directory containing trained model artifacts to be used to create the model version. See the [guide to deploying models](/ai-platform/prediction/docs/deploying-models) for more information. The total number of files under this directory must not exceed 1000. During projects.models.versions.create, AI Platform Prediction copies all files from the specified directory to a location managed by the service. From then on, AI Platform Prediction uses these copies of the model artifacts to serve predictions, not the original files in Cloud Storage, so this location is useful only as a historical record. If you specify container, then this field is optional. Otherwise, it is required. Learn [how to use this field with a custom container](/ai-platform/prediction/docs/custom-container-requirements#artifacts).',
      }),
    ),
    description: t.Optional(
      t.String({
        description: 'Optional. The description specified for the version when it was created.',
      }),
    ),
    errorMessage: t.Optional(
      t.String({ description: 'Output only. The details of a failure or a cancellation.' }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a model from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform model updates in order to avoid race conditions: An `etag` is returned in the response to `GetVersion`, and systems are expected to put that etag in the request to `UpdateVersion` to ensure that their change will be applied to the model as intended.',
      }),
    ),
    explanationConfig: t.Optional(GoogleCloudMlV1ExplanationConfigSchema),
    framework: t.Optional(
      t.UnionEnum(['FRAMEWORK_UNSPECIFIED', 'TENSORFLOW', 'SCIKIT_LEARN', 'XGBOOST'], {
        description:
          "Optional. The machine learning framework AI Platform uses to train this version of the model. Valid values are `TENSORFLOW`, `SCIKIT_LEARN`, `XGBOOST`. If you do not specify a framework, AI Platform will analyze files in the deployment_uri to determine a framework. If you choose `SCIKIT_LEARN` or `XGBOOST`, you must also set the runtime version of the model to 1.4 or greater. Do **not** specify a framework if you're deploying a [custom prediction routine](/ai-platform/prediction/docs/custom-prediction-routines) or if you're using a [custom container](/ai-platform/prediction/docs/use-custom-container).",
        default: undefined,
      }),
    ),
    isDefault: t.Optional(
      t.Boolean({
        description:
          'Output only. If true, this version will be used to handle prediction requests that do not specify a version. You can change the default version by calling projects.methods.versions.setDefault.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. One or more labels that you can add, to organize your model versions. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels. Note that this field is not updatable for mls1* models.',
      }),
    ),
    lastMigrationModelId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [AI Platform (Unified) `Model`](https://cloud.google.com/ai-platform-unified/docs/reference/rest/v1beta1/projects.locations.models) ID for the last [model migration](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
        readOnly: true,
      }),
    ),
    lastMigrationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The last time this version was successfully [migrated to AI Platform (Unified)](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
        readOnly: true,
      }),
    ),
    lastUseTime: t.Optional(
      t.String({ description: 'Output only. The time the version was last used for prediction.' }),
    ),
    machineType: t.Optional(
      t.String({
        description:
          'Optional. The type of machine on which to serve the model. Currently only applies to online prediction service. To learn about valid values for this field, read [Choosing a machine type for online prediction](/ai-platform/prediction/docs/machine-types-online-prediction). If this field is not specified and you are using a [regional endpoint](/ai-platform/prediction/docs/regional-endpoints), then the machine type defaults to `n1-standard-2`. If this field is not specified and you are using the global endpoint (`ml.googleapis.com`), then the machine type defaults to `mls1-c1-m2`.',
      }),
    ),
    manualScaling: t.Optional(GoogleCloudMlV1ManualScalingSchema),
    name: t.Optional(
      t.String({
        description:
          'Required. The name specified for the version when it was created. The version name must be unique within the model it is created in.',
      }),
    ),
    packageUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Cloud Storage paths (`gs://…`) of packages for [custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines) or [scikit-learn pipelines with custom code](/ml-engine/docs/scikit/exporting-for-prediction#custom-pipeline-code). For a custom prediction routine, one of these packages must contain your Predictor class (see [`predictionClass`](#Version.FIELDS.prediction_class)). Additionally, include any dependencies used by your Predictor or scikit-learn pipeline uses that are not already included in your selected [runtime version](/ml-engine/docs/tensorflow/runtime-version-list). If you specify this field, you must also set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater.',
      }),
    ),
    predictionClass: t.Optional(
      t.String({
        description:
          'Optional. The fully qualified name (module_name.class_name) of a class that implements the Predictor interface described in this reference field. The module containing this class should be included in a package provided to the [`packageUris` field](#Version.FIELDS.package_uris). Specify this field if and only if you are deploying a [custom prediction routine (beta)](/ml-engine/docs/tensorflow/custom-prediction-routines). If you specify this field, you must set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater and you must set `machineType` to a [legacy (MLS1) machine type](/ml-engine/docs/machine-types-online-prediction). The following code sample provides the Predictor interface: class Predictor(object): """Interface for constructing custom predictors.""" def predict(self, instances, **kwargs): """Performs custom prediction. Instances are the decoded values from the request. They have already been deserialized from JSON. Args: instances: A list of prediction input instances. **kwargs: A dictionary of keyword args provided as additional fields on the predict request body. Returns: A list of outputs containing the prediction results. This list must be JSON serializable. """ raise NotImplementedError() @classmethod def from_path(cls, model_dir): """Creates an instance of Predictor using the given path. Loading of the predictor should be done in this method. Args: model_dir: The local directory that contains the exported model file along with any additional files uploaded when creating the version resource. Returns: An instance implementing this Predictor class. """ raise NotImplementedError() Learn more about [the Predictor interface and custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines).',
      }),
    ),
    pythonVersion: t.Optional(
      t.String({
        description:
          "Required. The version of Python used in prediction. The following Python versions are available: * Python '3.7' is available when `runtime_version` is set to '1.15' or later. * Python '3.5' is available when `runtime_version` is set to a version from '1.4' to '1.14'. * Python '2.7' is available when `runtime_version` is set to '1.15' or earlier. Read more about the Python versions available for [each runtime version](/ml-engine/docs/runtime-version-list).",
      }),
    ),
    requestLoggingConfig: t.Optional(GoogleCloudMlV1RequestLoggingConfigSchema),
    routes: t.Optional(GoogleCloudMlV1RouteMapSchema),
    runtimeVersion: t.Optional(
      t.String({
        description:
          'Required. The AI Platform runtime version to use for this deployment. For more information, see the [runtime version list](/ml-engine/docs/runtime-version-list) and [how to manage runtime versions](/ml-engine/docs/versioning).',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'Optional. Specifies the service account for resource access control. If you specify this field, then you must also specify either the `containerSpec` or the `predictionClass` field. Learn more about [using a custom service account](/ai-platform/prediction/docs/custom-service-account).',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['UNKNOWN', 'READY', 'CREATING', 'FAILED', 'DELETING', 'UPDATING'], {
        description: 'Output only. The state of a version.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a version of the model. Each version is a trained model deployed in the cloud, ready to handle prediction requests. A model can have multiple versions. You can get information about all of the versions of a given model by calling projects.models.versions.list.',
  },
)

export const GoogleCloudMlV1ModelSchema = t.Object(
  {
    defaultVersion: t.Optional(GoogleCloudMlV1VersionSchema),
    description: t.Optional(
      t.String({
        description: 'Optional. The description specified for the model when it was created.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a model from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform model updates in order to avoid race conditions: An `etag` is returned in the response to `GetModel`, and systems are expected to put that etag in the request to `UpdateModel` to ensure that their change will be applied to the model as intended.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. One or more labels that you can add, to organize your models. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels. Note that this field is not updatable for mls1* models.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The name specified for the model when it was created. The model name must be unique within the project it is created in.',
      }),
    ),
    onlinePredictionConsoleLogging: t.Optional(
      t.Boolean({
        description:
          'Optional. If true, online prediction nodes send `stderr` and `stdout` streams to Cloud Logging. These can be more verbose than the standard access logs (see `onlinePredictionLogging`) and can incur higher cost. However, they are helpful for debugging. Note that [logs may incur a cost](/stackdriver/pricing), especially if your project receives prediction requests at a high QPS. Estimate your costs before enabling this option. Default is false.',
      }),
    ),
    onlinePredictionLogging: t.Optional(
      t.Boolean({
        description:
          'Optional. If true, online prediction access logs are sent to Cloud Logging. These logs are like standard server access logs, containing information like timestamp and latency for each request. Note that [logs may incur a cost](/stackdriver/pricing), especially if your project receives prediction requests at a high queries per second rate (QPS). Estimate your costs before enabling this option. Default is false.',
      }),
    ),
    regions: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional. The list of regions where the model is going to be deployed. Only one region per model is supported. Defaults to 'us-central1' if nothing is set. See the available regions for AI Platform services. Note: * No matter where a model is deployed, it can always be accessed by users from anywhere, both for online and batch prediction. * The region for a batch prediction job is set by the region field when submitting the batch prediction job and does not take its value from this field.",
      }),
    ),
  },
  {
    description:
      'Represents a machine learning solution. A model can have multiple versions, each of which is a deployed, trained model ready to receive prediction requests. The model itself is just a container.',
  },
)

export const GoogleCloudMlV1ListModelsResponseSchema = t.Object(
  {
    models: t.Optional(t.Array(GoogleCloudMlV1ModelSchema, { description: 'The list of models.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
      }),
    ),
  },
  { description: 'Response message for the ListModels method.' },
)

export const GoogleCloudMlV1ListOptimalTrialsRequestSchema = t.Object(
  {},
  { description: 'The request message for the ListTrials service method.' },
)

export const GoogleCloudMlV1TrialSchema = t.Object(
  {
    clientId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The identifier of the client that originally requested this trial.',
        readOnly: true,
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: "Output only. Time at which the trial's status changed to COMPLETED.",
        readOnly: true,
      }),
    ),
    finalMeasurement: t.Optional(GoogleCloudMlV1MeasurementSchema),
    infeasibleReason: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A human readable string describing why the trial is infeasible. This should only be set if trial_infeasible is true.',
        readOnly: true,
      }),
    ),
    measurements: t.Optional(
      t.Array(GoogleCloudMlV1MeasurementSchema, {
        description:
          'A list of measurements that are strictly lexicographically ordered by their induced tuples (steps, elapsed_time). These are used for early stopping computations.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the trial assigned by the service.',
        readOnly: true,
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudMlV1TrialParameterSchema, { description: 'The parameters of the trial.' }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the trial was started.',
        readOnly: true,
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'REQUESTED', 'ACTIVE', 'COMPLETED', 'STOPPING'], {
        description: 'The detailed state of a trial.',
        default: undefined,
      }),
    ),
    trialInfeasible: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. If true, the parameters in this trial are not attempted again.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A message representing a trial.' },
)

export const GoogleCloudMlV1ListOptimalTrialsResponseSchema = t.Object(
  {
    trials: t.Optional(
      t.Array(GoogleCloudMlV1TrialSchema, {
        description:
          'The pareto-optimal trials for multiple objective study or the optimal trial for single objective study. The definition of pareto-optimal can be checked in wiki page. https://en.wikipedia.org/wiki/Pareto_efficiency',
      }),
    ),
  },
  { description: 'The response message for the ListOptimalTrials method.' },
)

export const GoogleCloudMlV1StudyConfigSchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(
        ['ALGORITHM_UNSPECIFIED', 'GAUSSIAN_PROCESS_BANDIT', 'GRID_SEARCH', 'RANDOM_SEARCH'],
        { description: 'The search algorithm specified for the study.', default: undefined },
      ),
    ),
    automatedStoppingConfig: t.Optional(GoogleCloudMlV1AutomatedStoppingConfigSchema),
    metrics: t.Optional(
      t.Array(GoogleCloudMlV1StudyConfigMetricSpecSchema, {
        description: 'Metric specs for the study.',
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudMlV1StudyConfigParameterSpecSchema, {
        description: 'Required. The set of parameters to tune.',
      }),
    ),
  },
  { description: 'Represents configuration of a study.' },
)

export const GoogleCloudMlV1StudySchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the study was created.',
        readOnly: true,
      }),
    ),
    inactiveReason: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A human readable reason why the Study is inactive. This should be empty if a study is ACTIVE or COMPLETED.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of a study.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE', 'COMPLETED'], {
        description: 'Output only. The detailed state of a study.',
        readOnly: true,
        default: undefined,
      }),
    ),
    studyConfig: t.Optional(GoogleCloudMlV1StudyConfigSchema),
  },
  { description: 'A message representing a Study.' },
)

export const GoogleCloudMlV1ListStudiesResponseSchema = t.Object({
  studies: t.Optional(
    t.Array(GoogleCloudMlV1StudySchema, {
      description: 'The studies associated with the project.',
    }),
  ),
})

export const GoogleCloudMlV1ListTrialsResponseSchema = t.Object(
  {
    trials: t.Optional(
      t.Array(GoogleCloudMlV1TrialSchema, { description: 'The trials associated with the study.' }),
    ),
  },
  { description: 'The response message for the ListTrials method.' },
)

export const GoogleCloudMlV1ListVersionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
      }),
    ),
    versions: t.Optional(
      t.Array(GoogleCloudMlV1VersionSchema, { description: 'The list of versions.' }),
    ),
  },
  { description: 'Response message for the ListVersions method.' },
)

export const GoogleCloudMlV1OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'The time the operation was submitted.' })),
    endTime: t.Optional(t.String({ description: 'The time operation processing completed.' })),
    isCancellationRequested: t.Optional(
      t.Boolean({
        description: 'Indicates whether a request to cancel this operation has been made.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The user labels, inherited from the model or the model version being operated on.',
      }),
    ),
    modelName: t.Optional(
      t.String({ description: 'Contains the name of the model associated with the operation.' }),
    ),
    operationType: t.Optional(
      t.UnionEnum(
        [
          'OPERATION_TYPE_UNSPECIFIED',
          'CREATE_VERSION',
          'DELETE_VERSION',
          'DELETE_MODEL',
          'UPDATE_MODEL',
          'UPDATE_VERSION',
          'UPDATE_CONFIG',
        ],
        { description: 'The operation type.', default: undefined },
      ),
    ),
    projectNumber: t.Optional(
      t.String({ description: 'Contains the project number associated with the operation.' }),
    ),
    startTime: t.Optional(t.String({ description: 'The time operation processing started.' })),
    version: t.Optional(GoogleCloudMlV1VersionSchema),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const GoogleCloudMlV1PredictRequestSchema = t.Object(
  { httpBody: t.Optional(GoogleApiHttpBodySchema) },
  { description: 'Request for predictions to be issued against a trained model.' },
)

export const GoogleCloudMlV1SetDefaultVersionRequestSchema = t.Object(
  {},
  { description: 'Request message for the SetDefaultVersion request.' },
)

export const GoogleCloudMlV1StopTrialRequestSchema = t.Object({})

export const GoogleCloudMlV1SuggestTrialsMetadataSchema = t.Object(
  {
    clientId: t.Optional(
      t.String({ description: 'The identifier of the client that is requesting the suggestion.' }),
    ),
    createTime: t.Optional(t.String({ description: 'The time operation was submitted.' })),
    study: t.Optional(
      t.String({ description: 'The name of the study that the trial belongs to.' }),
    ),
    suggestionCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of suggestions requested.',
      }),
    ),
  },
  {
    description:
      'Metadata field of a google.longrunning.Operation associated with a SuggestTrialsRequest.',
  },
)

export const GoogleCloudMlV1SuggestTrialsRequestSchema = t.Object(
  {
    clientId: t.Optional(
      t.String({
        description:
          'Required. The identifier of the client that is requesting the suggestion. If multiple SuggestTrialsRequests have the same `client_id`, the service will return the identical suggested trial if the trial is pending, and provide a new trial if the last suggested trial was completed.',
      }),
    ),
    suggestionCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. The number of suggestions requested.',
      }),
    ),
  },
  { description: 'The request message for the SuggestTrial service method.' },
)

export const GoogleCloudMlV1SuggestTrialsResponseSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({ description: 'The time at which operation processing completed.' }),
    ),
    startTime: t.Optional(
      t.String({ description: 'The time at which the operation was started.' }),
    ),
    studyState: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE', 'COMPLETED'], {
        description: 'The state of the study.',
        default: undefined,
      }),
    ),
    trials: t.Optional(t.Array(GoogleCloudMlV1TrialSchema, { description: 'A list of trials.' })),
  },
  {
    description:
      'This message will be placed in the response field of a completed google.longrunning.Operation associated with a SuggestTrials request.',
  },
)

export const GoogleIamV1AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const GoogleIamV1AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const GoogleTypeExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const GoogleIamV1BindingSchema = t.Object(
  {
    condition: t.Optional(GoogleTypeExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const GoogleIamV1PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const GoogleIamV1SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(GoogleIamV1PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const GoogleIamV1TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const GoogleIamV1TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

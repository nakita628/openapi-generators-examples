import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleApiHttpBodySchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP Content-Type header value specifying the content type of the body.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP request/response body as raw binary.' }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'Application specific response metadata. Must be set in the first response for streaming APIs.',
    }),
  ),
}).annotate({
  description:
    "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
})

export type GoogleApiHttpBody = Schema.Schema.Type<typeof GoogleApiHttpBodySchema>

export const GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema =
  Schema.Struct({
    useElapsedTime: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, measurement.elapsed_time is used as the x-axis of each Trials Decay Curve. Otherwise, Measurement.steps will be used as the x-axis.',
      }),
    ),
  })

export type GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfig =
  Schema.Schema.Type<
    typeof GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema
  >

export const GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema =
  Schema.Struct({
    useElapsedTime: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If true, the median automated stopping rule applies to measurement.use_elapsed_time, which means the elapsed_time field of the current trial's latest measurement is used to compute the median objective value for each completed trial.",
      }),
    ),
  }).annotate({
    description:
      "The median automated stopping rule stops a pending trial if the trial's best objective_value is strictly below the median 'performance' of all completed trials reported up to the trial's last measurement. Currently, 'performance' refers to the running average of the objective values reported by the trial in each measurement.",
  })

export type GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfig =
  Schema.Schema.Type<
    typeof GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema
  >

export const GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema = Schema.Struct({
  objectiveValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The objective value at this training step.' }),
  ),
  trainingStep: Schema.optionalKey(
    Schema.String.annotate({ description: 'The global training step for this metric.' }),
  ),
}).annotate({ description: 'An observed value of a metric.' })

export type GoogleCloudMlV1HyperparameterOutputHyperparameterMetric = Schema.Schema.Type<
  typeof GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema
>

export const GoogleCloudMlV1MeasurementMetricSchema = Schema.Struct({
  metric: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Metric name.' })),
  value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Required. The value for this metric.' }),
  ),
}).annotate({ description: 'A message representing a metric in the measurement.' })

export type GoogleCloudMlV1MeasurementMetric = Schema.Schema.Type<
  typeof GoogleCloudMlV1MeasurementMetricSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Must be specified if type is `CATEGORICAL`. The list of possible categories.',
    }),
  ),
})

export type GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'Must be specified if type is `DISCRETE`. A list of feasible points. The list should be in strictly increasing order. For instance, this parameter might have possible settings of 1.5, 2.5, and 4.0. This list should not contain more than 1,000 values.',
    }),
  ),
})

export type GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema = Schema.Struct({
  maxValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Must be specified if type is `DOUBLE`. Maximum value of the parameter.',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Must be specified if type is `DOUBLE`. Minimum value of the parameter.',
    }),
  ),
})

export type GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema = Schema.Struct({
  maxValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Must be specified if type is `INTEGER`. Maximum value of the parameter.',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Must be specified if type is `INTEGER`. Minimum value of the parameter.',
    }),
  ),
})

export type GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema =
  Schema.Struct({
    values: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Matches values of the parent parameter with type 'CATEGORICAL'. All values must exist in `categorical_value_spec` of parent parameter.",
      }),
    ),
  }).annotate({
    description: 'Represents the spec to match categorical values from parent parameter.',
  })

export type GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpec =
  Schema.Schema.Type<
    typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema
  >

export const GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema =
  Schema.Struct({
    values: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description:
          "Matches values of the parent parameter with type 'DISCRETE'. All values must exist in `discrete_value_spec` of parent parameter.",
      }),
    ),
  }).annotate({
    description: 'Represents the spec to match discrete values from parent parameter.',
  })

export type GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpec =
  Schema.Schema.Type<
    typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema
  >

export const GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema =
  Schema.Struct({
    values: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Matches values of the parent parameter with type 'INTEGER'. All values must lie in `integer_value_spec` of parent parameter.",
      }),
    ),
  }).annotate({ description: 'Represents the spec to match integer values from parent parameter.' })

export type GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigMetricSpecSchema = Schema.Struct({
  goal: Schema.optionalKey(
    Schema.Literals(['GOAL_TYPE_UNSPECIFIED', 'MAXIMIZE', 'MINIMIZE']).annotate({
      description: 'Required. The optimization goal of the metric.',
    }),
  ),
  metric: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the metric.' }),
  ),
}).annotate({ description: 'Represents a metric to optimize.' })

export type GoogleCloudMlV1StudyConfigMetricSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1StudyConfigMetricSpecSchema
>

type GoogleCloudMlV1StudyConfigParameterSpecType = {
  categoricalValueSpec?: Schema.Schema.Type<
    typeof GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema
  >
  childParameterSpecs?: readonly GoogleCloudMlV1StudyConfigParameterSpecType[]
  discreteValueSpec?: Schema.Schema.Type<
    typeof GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema
  >
  doubleValueSpec?: Schema.Schema.Type<
    typeof GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema
  >
  integerValueSpec?: Schema.Schema.Type<
    typeof GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema
  >
  parameter?: string
  parentCategoricalValues?: Schema.Schema.Type<
    typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema
  >
  parentDiscreteValues?: Schema.Schema.Type<
    typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema
  >
  parentIntValues?: Schema.Schema.Type<
    typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema
  >
  scaleType?:
    | 'SCALE_TYPE_UNSPECIFIED'
    | 'UNIT_LINEAR_SCALE'
    | 'UNIT_LOG_SCALE'
    | 'UNIT_REVERSE_LOG_SCALE'
  type?: 'PARAMETER_TYPE_UNSPECIFIED' | 'DOUBLE' | 'INTEGER' | 'CATEGORICAL' | 'DISCRETE'
}

export const GoogleCloudMlV1StudyConfigParameterSpecSchema: Schema.Codec<
  GoogleCloudMlV1StudyConfigParameterSpecType,
  unknown
> = Schema.Struct({
  categoricalValueSpec: Schema.optionalKey(
    GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema.annotate({
      description: "The value spec for a 'CATEGORICAL' parameter.",
    }),
  ),
  childParameterSpecs: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GoogleCloudMlV1StudyConfigParameterSpecSchema)).annotate({
      description:
        "A child node is active if the parameter's value matches the child node's matching_parent_values. If two items in child_parameter_specs have the same name, they must have disjoint matching_parent_values.",
    }),
  ),
  discreteValueSpec: Schema.optionalKey(
    GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema.annotate({
      description: "The value spec for a 'DISCRETE' parameter.",
    }),
  ),
  doubleValueSpec: Schema.optionalKey(
    GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema.annotate({
      description: "The value spec for a 'DOUBLE' parameter.",
    }),
  ),
  integerValueSpec: Schema.optionalKey(
    GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema.annotate({
      description: "The value spec for an 'INTEGER' parameter.",
    }),
  ),
  parameter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The parameter name must be unique amongst all ParameterSpecs.',
    }),
  ),
  parentCategoricalValues: Schema.optionalKey(
    GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema,
  ),
  parentDiscreteValues: Schema.optionalKey(
    GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema,
  ),
  parentIntValues: Schema.optionalKey(
    GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema,
  ),
  scaleType: Schema.optionalKey(
    Schema.Literals([
      'SCALE_TYPE_UNSPECIFIED',
      'UNIT_LINEAR_SCALE',
      'UNIT_LOG_SCALE',
      'UNIT_REVERSE_LOG_SCALE',
    ]).annotate({
      description: 'How the parameter should be scaled. Leave unset for categorical parameters.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'PARAMETER_TYPE_UNSPECIFIED',
      'DOUBLE',
      'INTEGER',
      'CATEGORICAL',
      'DISCRETE',
    ]).annotate({ description: 'Required. The type of the parameter.' }),
  ),
}).annotate({ description: 'Represents a single parameter to optimize.' })

export type GoogleCloudMlV1StudyConfigParameterSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1StudyConfigParameterSpecSchema
>

export const GoogleCloudMlV1TrialParameterSchema = Schema.Struct({
  floatValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Must be set if ParameterType is DOUBLE or DISCRETE.' }),
  ),
  intValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Must be set if ParameterType is INTEGER' }),
  ),
  parameter: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the parameter.' }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Must be set if ParameterTypeis CATEGORICAL' }),
  ),
}).annotate({
  description:
    'A message representing a parameter to be tuned. Contains the name of the parameter and the suggested value to use for this trial.',
})

export type GoogleCloudMlV1TrialParameter = Schema.Schema.Type<
  typeof GoogleCloudMlV1TrialParameterSchema
>

export const GoogleCloudMlV1AcceleratorConfigSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of accelerators to attach to each machine running the job.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of accelerator to use.' }),
  ),
}).annotate({
  description:
    'Represents a hardware accelerator request config. Note that the AcceleratorConfig can be used in both Jobs and Versions. Learn more about [accelerators for training](/ml-engine/docs/using-gpus) and [accelerators for online prediction](/ml-engine/docs/machine-types-online-prediction#gpus).',
})

export type GoogleCloudMlV1AcceleratorConfig = Schema.Schema.Type<
  typeof GoogleCloudMlV1AcceleratorConfigSchema
>

export const GoogleCloudMlV1MeasurementSchema = Schema.Struct({
  elapsedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time that the trial has been running at the point of this measurement.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1MeasurementMetricSchema).annotate({
      description: 'Provides a list of metrics that act as inputs into the objective function.',
    }),
  ),
  stepCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of steps a machine learning model has been trained for. Must be non-negative.',
    }),
  ),
}).annotate({ description: 'A message representing a measurement.' })

export type GoogleCloudMlV1Measurement = Schema.Schema.Type<typeof GoogleCloudMlV1MeasurementSchema>

export const GoogleCloudMlV1AddTrialMeasurementRequestSchema = Schema.Struct({
  measurement: Schema.optionalKey(
    GoogleCloudMlV1MeasurementSchema.annotate({
      description: 'Required. The measurement to be added to a trial.',
    }),
  ),
}).annotate({ description: 'The request message for the AddTrialMeasurement service method.' })

export type GoogleCloudMlV1AddTrialMeasurementRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1AddTrialMeasurementRequestSchema
>

export const GoogleCloudMlV1MetricSpecSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Literals(['METRIC_NAME_UNSPECIFIED', 'CPU_USAGE', 'GPU_DUTY_CYCLE']).annotate({
      description: 'metric name.',
    }),
  ),
  target: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Target specifies the target value for the given metric; once real metric deviates from the threshold by a certain percentage, the node count changes.',
    }),
  ),
}).annotate({
  description:
    'MetricSpec contains the specifications to use to calculate the desired nodes count when autoscaling is enabled.',
})

export type GoogleCloudMlV1MetricSpec = Schema.Schema.Type<typeof GoogleCloudMlV1MetricSpecSchema>

export const GoogleCloudMlV1AutoScalingSchema = Schema.Struct({
  maxNodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of nodes to scale this model under load. The actual value will depend on resource quota and availability.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1MetricSpecSchema).annotate({
      description:
        'MetricSpec contains the specifications to use to calculate the desired nodes count.',
    }),
  ),
  minNodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Optional. The minimum number of nodes to allocate for this model. These nodes are always up, starting from the time the model is deployed. Therefore, the cost of operating this model will be at least `rate` * `min_nodes` * number of hours since last billing cycle, where `rate` is the cost per node-hour as documented in the [pricing guide](/ml-engine/docs/pricing), even if no predictions are performed. There is additional cost for each prediction performed. Unlike manual scaling, if the load gets too heavy for the nodes that are up, the service will automatically add nodes to handle the increased load as well as scale back as traffic drops, always maintaining at least `min_nodes`. You will be charged for the time in which additional nodes are used. If `min_nodes` is not specified and AutoScaling is used with a [legacy (MLS1) machine type](/ml-engine/docs/machine-types-online-prediction), `min_nodes` defaults to 0, in which case, when traffic to a model stops (and after a cool-down period), nodes will be shut down and no charges will be incurred until traffic to the model resumes. If `min_nodes` is not specified and AutoScaling is used with a [Compute Engine (N1) machine type](/ml-engine/docs/machine-types-online-prediction), `min_nodes` defaults to 1. `min_nodes` must be at least 1 for use with a Compute Engine machine type. You can set `min_nodes` when creating the model version, and you can also update `min_nodes` for an existing version: update_body.json: { 'autoScaling': { 'minNodes': 5 } } HTTP request: PATCH https://ml.googleapis.com/v1/{name=projects/*/models/*/versions/*}?update_mask=autoScaling.minNodes -d @./update_body.json ",
    }),
  ),
}).annotate({ description: 'Options for automatically scaling a model.' })

export type GoogleCloudMlV1AutoScaling = Schema.Schema.Type<typeof GoogleCloudMlV1AutoScalingSchema>

export const GoogleCloudMlV1AutomatedStoppingConfigSchema = Schema.Struct({
  decayCurveStoppingConfig: Schema.optionalKey(
    GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema,
  ),
  medianAutomatedStoppingConfig: Schema.optionalKey(
    GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema,
  ),
}).annotate({
  description:
    'Configuration for Automated Early Stopping of Trials. If no implementation_config is set, automated early stopping will not be run.',
})

export type GoogleCloudMlV1AutomatedStoppingConfig = Schema.Schema.Type<
  typeof GoogleCloudMlV1AutomatedStoppingConfigSchema
>

export const GoogleCloudMlV1BuiltInAlgorithmOutputSchema = Schema.Struct({
  framework: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Framework on which the built-in algorithm was trained.',
    }),
  ),
  modelPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Cloud Storage path to the `model/` directory where the training job saves the trained model. Only set for successful jobs that don't use hyperparameter tuning.",
    }),
  ),
  pythonVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Python version on which the built-in algorithm was trained.',
    }),
  ),
  runtimeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AI Platform runtime version on which the built-in algorithm was trained.',
    }),
  ),
}).annotate({ description: 'Represents output related to a built-in algorithm Job.' })

export type GoogleCloudMlV1BuiltInAlgorithmOutput = Schema.Schema.Type<
  typeof GoogleCloudMlV1BuiltInAlgorithmOutputSchema
>

export const GoogleCloudMlV1CancelJobRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for the CancelJob method.',
})

export type GoogleCloudMlV1CancelJobRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1CancelJobRequestSchema
>

export const GoogleCloudMlV1CapabilitySchema = Schema.Struct({
  availableAccelerators: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'Available accelerators for the capability.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'TRAINING', 'BATCH_PREDICTION', 'ONLINE_PREDICTION']),
  ),
})

export type GoogleCloudMlV1Capability = Schema.Schema.Type<typeof GoogleCloudMlV1CapabilitySchema>

export const GoogleCloudMlV1CheckTrialEarlyStoppingStateMetatdataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the operation was submitted.' }),
  ),
  study: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the study that the trial belongs to.' }),
  ),
  trial: Schema.optionalKey(Schema.String.annotate({ description: 'The trial name.' })),
}).annotate({
  description:
    'This message will be placed in the metadata field of a google.longrunning.Operation associated with a CheckTrialEarlyStoppingState request.',
})

export type GoogleCloudMlV1CheckTrialEarlyStoppingStateMetatdata = Schema.Schema.Type<
  typeof GoogleCloudMlV1CheckTrialEarlyStoppingStateMetatdataSchema
>

export const GoogleCloudMlV1CheckTrialEarlyStoppingStateRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for the CheckTrialEarlyStoppingState service method.',
})

export type GoogleCloudMlV1CheckTrialEarlyStoppingStateRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1CheckTrialEarlyStoppingStateRequestSchema
>

export const GoogleCloudMlV1CheckTrialEarlyStoppingStateResponseSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which operation processing completed.' }),
  ),
  shouldStop: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the Trial should stop.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the operation was started.' }),
  ),
}).annotate({
  description:
    'The message will be placed in the response field of a completed google.longrunning.Operation associated with a CheckTrialEarlyStoppingState request.',
})

export type GoogleCloudMlV1CheckTrialEarlyStoppingStateResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1CheckTrialEarlyStoppingStateResponseSchema
>

export const GoogleCloudMlV1CompleteTrialRequestSchema = Schema.Struct({
  finalMeasurement: Schema.optionalKey(
    GoogleCloudMlV1MeasurementSchema.annotate({
      description:
        "Optional. If provided, it will be used as the completed trial's final_measurement; Otherwise, the service will auto-select a previously reported measurement as the final-measurement",
    }),
  ),
  infeasibleReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human readable reason why the trial was infeasible. This should only be provided if `trial_infeasible` is true.',
    }),
  ),
  trialInfeasible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. True if the trial cannot be run with the given Parameter, and final_measurement will be ignored.',
    }),
  ),
}).annotate({ description: 'The request message for the CompleteTrial service method.' })

export type GoogleCloudMlV1CompleteTrialRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1CompleteTrialRequestSchema
>

export const GoogleCloudMlV1ConfigSchema = Schema.Struct({
  tpuServiceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The service account Cloud ML uses to run on TPU node.',
    }),
  ),
})

export type GoogleCloudMlV1Config = Schema.Schema.Type<typeof GoogleCloudMlV1ConfigSchema>

export const GoogleCloudMlV1ContainerPortSchema = Schema.Struct({
  containerPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of the port to expose on the container. This must be a valid port number: 0 < PORT_NUMBER < 65536.',
    }),
  ),
}).annotate({
  description:
    'Represents a network port in a single container. This message is a subset of the [Kubernetes ContainerPort v1 core specification](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#containerport-v1-core).',
})

export type GoogleCloudMlV1ContainerPort = Schema.Schema.Type<
  typeof GoogleCloudMlV1ContainerPortSchema
>

export const GoogleCloudMlV1EnvVarSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the environment variable. Must be a [valid C identifier](https://github.com/kubernetes/kubernetes/blob/v1.18.8/staging/src/k8s.io/apimachinery/pkg/util/validation/validation.go#L258) and must not begin with the prefix `AIP_`.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value of the environment variable. Defaults to an empty string. In this field, you can reference [environment variables set by AI Platform Prediction](/ai-platform/prediction/docs/custom-container-requirements#aip-variables) and environment variables set earlier in the same env field as where this message occurs. You cannot reference environment variables set in the Docker image. In order for environment variables to be expanded, reference them by using the following syntax: $(VARIABLE_NAME) Note that this differs from Bash variable expansion, which does not use parentheses. If a variable cannot be resolved, the reference in the input string is used unchanged. To avoid variable expansion, you can escape this syntax with `$$`; for example: $$(VARIABLE_NAME)',
    }),
  ),
}).annotate({
  description:
    'Represents an environment variable to be made available in a container. This message is a subset of the [Kubernetes EnvVar v1 core specification](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#envvar-v1-core).',
})

export type GoogleCloudMlV1EnvVar = Schema.Schema.Type<typeof GoogleCloudMlV1EnvVarSchema>

export const GoogleCloudMlV1ContainerSpecSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Immutable. Specifies arguments for the command that runs when the container starts. This overrides the container's [`CMD`](https://docs.docker.com/engine/reference/builder/#cmd). Specify this field as an array of executable and arguments, similar to a Docker `CMD`'s \"default parameters\" form. If you don't specify this field but do specify the command field, then the command from the `command` field runs without any additional arguments. See the [Kubernetes documentation about how the `command` and `args` fields interact with a container's `ENTRYPOINT` and `CMD`](https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#notes). If you don't specify this field and don't specify the `commmand` field, then the container's [`ENTRYPOINT`](https://docs.docker.com/engine/reference/builder/#cmd) and `CMD` determine what runs based on their default behavior. See the [Docker documentation about how `CMD` and `ENTRYPOINT` interact](https://docs.docker.com/engine/reference/builder/#understand-how-cmd-and-entrypoint-interact). In this field, you can reference [environment variables set by AI Platform Prediction](/ai-platform/prediction/docs/custom-container-requirements#aip-variables) and environment variables set in the env field. You cannot reference environment variables set in the Docker image. In order for environment variables to be expanded, reference them by using the following syntax: $( VARIABLE_NAME) Note that this differs from Bash variable expansion, which does not use parentheses. If a variable cannot be resolved, the reference in the input string is used unchanged. To avoid variable expansion, you can escape this syntax with `$$`; for example: $$(VARIABLE_NAME) This field corresponds to the `args` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).",
    }),
  ),
  command: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Immutable. Specifies the command that runs when the container starts. This overrides the container's [`ENTRYPOINT`](https://docs.docker.com/engine/reference/builder/#entrypoint). Specify this field as an array of executable and arguments, similar to a Docker `ENTRYPOINT`'s \"exec\" form, not its \"shell\" form. If you do not specify this field, then the container's `ENTRYPOINT` runs, in conjunction with the args field or the container's [`CMD`](https://docs.docker.com/engine/reference/builder/#cmd), if either exists. If this field is not specified and the container does not have an `ENTRYPOINT`, then refer to the [Docker documentation about how `CMD` and `ENTRYPOINT` interact](https://docs.docker.com/engine/reference/builder/#understand-how-cmd-and-entrypoint-interact). If you specify this field, then you can also specify the `args` field to provide additional arguments for this command. However, if you specify this field, then the container's `CMD` is ignored. See the [Kubernetes documentation about how the `command` and `args` fields interact with a container's `ENTRYPOINT` and `CMD`](https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#notes). In this field, you can reference [environment variables set by AI Platform Prediction](/ai-platform/prediction/docs/custom-container-requirements#aip-variables) and environment variables set in the env field. You cannot reference environment variables set in the Docker image. In order for environment variables to be expanded, reference them by using the following syntax: $( VARIABLE_NAME) Note that this differs from Bash variable expansion, which does not use parentheses. If a variable cannot be resolved, the reference in the input string is used unchanged. To avoid variable expansion, you can escape this syntax with `$$`; for example: $$(VARIABLE_NAME) This field corresponds to the `command` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).",
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1EnvVarSchema).annotate({
      description:
        'Immutable. List of environment variables to set in the container. After the container starts running, code running in the container can read these environment variables. Additionally, the command and args fields can reference these variables. Later entries in this list can also reference earlier entries. For example, the following example sets the variable `VAR_2` to have the value `foo bar`: ```json [ { "name": "VAR_1", "value": "foo" }, { "name": "VAR_2", "value": "$(VAR_1) bar" } ] ``` If you switch the order of the variables in the example, then the expansion does not occur. This field corresponds to the `env` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URI of the Docker image to be used as the custom container for serving predictions. This URI must identify [an image in Artifact Registry](/artifact-registry/docs/overview) and begin with the hostname `{REGION}-docker.pkg.dev`, where `{REGION}` is replaced by the region that matches AI Platform Prediction [regional endpoint](/ai-platform/prediction/docs/regional-endpoints) that you are using. For example, if you are using the `us-central1-ml.googleapis.com` endpoint, then this URI must begin with `us-central1-docker.pkg.dev`. To use a custom container, the [AI Platform Google-managed service account](/ai-platform/prediction/docs/custom-service-account#default) must have permission to pull (read) the Docker image at this URI. The AI Platform Google-managed service account has the following format: `service-{PROJECT_NUMBER}@cloud-ml.google.com.iam.gserviceaccount.com` {PROJECT_NUMBER} is replaced by your Google Cloud project number. By default, this service account has necessary permissions to pull an Artifact Registry image in the same Google Cloud project where you are using AI Platform Prediction. In this case, no configuration is necessary. If you want to use an image from a different Google Cloud project, learn how to [grant the Artifact Registry Reader (roles/artifactregistry.reader) role for a repository](/artifact-registry/docs/access-control#grant-repo) to your projet's AI Platform Google-managed service account. To learn about the requirements for the Docker image itself, read [Custom container requirements](/ai-platform/prediction/docs/custom-container-requirements).",
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1ContainerPortSchema).annotate({
      description:
        'Immutable. List of ports to expose from the container. AI Platform Prediction sends any prediction requests that it receives to the first port on this list. AI Platform Prediction also sends [liveness and health checks](/ai-platform/prediction/docs/custom-container-requirements#health) to this port. If you do not specify this field, it defaults to following value: ```json [ { "containerPort": 8080 } ] ``` AI Platform Prediction does not use ports other than the first one listed. This field corresponds to the `ports` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).',
    }),
  ),
}).annotate({
  description:
    'Specification of a custom container for serving predictions. This message is a subset of the [Kubernetes Container v1 core specification](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).',
})

export type GoogleCloudMlV1ContainerSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1ContainerSpecSchema
>

export const GoogleCloudMlV1DiskConfigSchema = Schema.Struct({
  bootDiskSizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Size in GB of the boot disk (default is 100GB).',
    }),
  ),
  bootDiskType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the boot disk (default is "pd-ssd"). Valid values: "pd-ssd" (Persistent Disk Solid State Drive) or "pd-standard" (Persistent Disk Hard Disk Drive).',
    }),
  ),
}).annotate({ description: 'Represents the config of disk options.' })

export type GoogleCloudMlV1DiskConfig = Schema.Schema.Type<typeof GoogleCloudMlV1DiskConfigSchema>

export const GoogleCloudMlV1EncryptionConfigSchema = Schema.Struct({
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud KMS resource identifier of the customer-managed encryption key used to protect a resource, such as a training job. It has the following format: `projects/{PROJECT_ID}/locations/{REGION}/keyRings/{KEY_RING_NAME}/cryptoKeys/{KEY_NAME}`',
    }),
  ),
}).annotate({
  description:
    'Represents a custom encryption key configuration that can be applied to a resource.',
})

export type GoogleCloudMlV1EncryptionConfig = Schema.Schema.Type<
  typeof GoogleCloudMlV1EncryptionConfigSchema
>

export const GoogleCloudMlV1ExplainRequestSchema = Schema.Struct({
  httpBody: Schema.optionalKey(
    GoogleApiHttpBodySchema.annotate({ description: 'Required. The explanation request body.' }),
  ),
}).annotate({ description: 'Request for explanations to be issued against a trained model.' })

export type GoogleCloudMlV1ExplainRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1ExplainRequestSchema
>

export const GoogleCloudMlV1IntegratedGradientsAttributionSchema = Schema.Struct({
  numIntegralSteps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of steps for approximating the path integral. A good value to start is 50 and gradually increase until the sum to diff property is met within the desired error range.',
    }),
  ),
}).annotate({
  description:
    "Attributes credit by computing the Aumann-Shapley value taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1703.01365",
})

export type GoogleCloudMlV1IntegratedGradientsAttribution = Schema.Schema.Type<
  typeof GoogleCloudMlV1IntegratedGradientsAttributionSchema
>

export const GoogleCloudMlV1SampledShapleyAttributionSchema = Schema.Struct({
  numPaths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of feature permutations to consider when approximating the Shapley values.',
    }),
  ),
}).annotate({
  description:
    'An attribution method that approximates Shapley values for features that contribute to the label being predicted. A sampling strategy is used to approximate the value rather than considering all subsets of features.',
})

export type GoogleCloudMlV1SampledShapleyAttribution = Schema.Schema.Type<
  typeof GoogleCloudMlV1SampledShapleyAttributionSchema
>

export const GoogleCloudMlV1XraiAttributionSchema = Schema.Struct({
  numIntegralSteps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of steps for approximating the path integral. A good value to start is 50 and gradually increase until the sum to diff property is met within the desired error range.',
    }),
  ),
}).annotate({
  description:
    "Attributes credit by computing the XRAI taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1906.02825 Currently only implemented for models with natural image inputs.",
})

export type GoogleCloudMlV1XraiAttribution = Schema.Schema.Type<
  typeof GoogleCloudMlV1XraiAttributionSchema
>

export const GoogleCloudMlV1ExplanationConfigSchema = Schema.Struct({
  integratedGradientsAttribution: Schema.optionalKey(
    GoogleCloudMlV1IntegratedGradientsAttributionSchema.annotate({
      description:
        "Attributes credit by computing the Aumann-Shapley value taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1703.01365",
    }),
  ),
  sampledShapleyAttribution: Schema.optionalKey(
    GoogleCloudMlV1SampledShapleyAttributionSchema.annotate({
      description:
        'An attribution method that approximates Shapley values for features that contribute to the label being predicted. A sampling strategy is used to approximate the value rather than considering all subsets of features.',
    }),
  ),
  xraiAttribution: Schema.optionalKey(
    GoogleCloudMlV1XraiAttributionSchema.annotate({
      description:
        "Attributes credit by computing the XRAI taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1906.02825 Currently only implemented for models with natural image inputs.",
    }),
  ),
}).annotate({
  description:
    'Message holding configuration options for explaining model predictions. There are three feature attribution methods supported for TensorFlow models: integrated gradients, sampled Shapley, and XRAI. [Learn more about feature attributions.](/ai-platform/prediction/docs/ai-explanations/overview)',
})

export type GoogleCloudMlV1ExplanationConfig = Schema.Schema.Type<
  typeof GoogleCloudMlV1ExplanationConfigSchema
>

export const GoogleCloudMlV1GetConfigResponseSchema = Schema.Struct({
  config: Schema.optionalKey(GoogleCloudMlV1ConfigSchema),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The service account Cloud ML uses to access resources in the project.',
    }),
  ),
  serviceAccountProject: Schema.optionalKey(
    Schema.String.annotate({ description: 'The project number for `service_account`.' }),
  ),
}).annotate({ description: 'Returns service account information associated with a project.' })

export type GoogleCloudMlV1GetConfigResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1GetConfigResponseSchema
>

export const GoogleCloudMlV1HyperparameterOutputSchema = Schema.Struct({
  allMetrics: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema).annotate({
      description:
        'All recorded object metrics for this trial. This field is not currently populated.',
    }),
  ),
  builtInAlgorithmOutput: Schema.optionalKey(
    GoogleCloudMlV1BuiltInAlgorithmOutputSchema.annotate({
      description:
        'Details related to built-in algorithms jobs. Only set for trials of built-in algorithms jobs that have succeeded.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. End time for the trial.' }),
  ),
  finalMetric: Schema.optionalKey(
    GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema.annotate({
      description: 'The final objective metric seen for this trial.',
    }),
  ),
  hyperparameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The hyperparameters given to this trial.',
    }),
  ),
  isTrialStoppedEarly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the trial is stopped early.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Start time for the trial.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'QUEUED',
      'PREPARING',
      'RUNNING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLING',
      'CANCELLED',
    ]).annotate({ description: 'Output only. The detailed state of the trial.' }),
  ),
  trialId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The trial id for these results.' }),
  ),
  webAccessUris: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "URIs for accessing [interactive shells](https://cloud.google.com/ai-platform/training/docs/monitor-debug-interactive-shell) (one URI for each training node). Only available if this trial is part of a hyperparameter tuning job and the job's training_input.enable_web_access is `true`. The keys are names of each node in the training job; for example, `master-replica-0` for the master node, `worker-replica-0` for the first worker, and `ps-replica-0` for the first parameter server. The values are the URIs for each node's interactive shell.",
    }),
  ),
}).annotate({
  description:
    'Represents the result of a single hyperparameter tuning trial from a training job. The TrainingOutput object that is returned on successful completion of a training job with hyperparameter tuning includes a list of HyperparameterOutput objects, one for each successful trial.',
})

export type GoogleCloudMlV1HyperparameterOutput = Schema.Schema.Type<
  typeof GoogleCloudMlV1HyperparameterOutputSchema
>

export const GoogleCloudMlV1ParameterSpecSchema = Schema.Struct({
  categoricalValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required if type is `CATEGORICAL`. The list of possible categories.',
    }),
  ),
  discreteValues: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'Required if type is `DISCRETE`. A list of feasible points. The list should be in strictly increasing order. For instance, this parameter might have possible settings of 1.5, 2.5, and 4.0. This list should not contain more than 1,000 values.',
    }),
  ),
  maxValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required if type is `DOUBLE` or `INTEGER`. This field should be unset if type is `CATEGORICAL`. This value should be integers if type is `INTEGER`.',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required if type is `DOUBLE` or `INTEGER`. This field should be unset if type is `CATEGORICAL`. This value should be integers if type is INTEGER.',
    }),
  ),
  parameterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The parameter name must be unique amongst all ParameterConfigs in a HyperparameterSpec message. E.g., "learning_rate".',
    }),
  ),
  scaleType: Schema.optionalKey(
    Schema.Literals([
      'NONE',
      'UNIT_LINEAR_SCALE',
      'UNIT_LOG_SCALE',
      'UNIT_REVERSE_LOG_SCALE',
    ]).annotate({
      description:
        'Optional. How the parameter should be scaled to the hypercube. Leave unset for categorical parameters. Some kind of scaling is strongly recommended for real or integral parameters (e.g., `UNIT_LINEAR_SCALE`).',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'PARAMETER_TYPE_UNSPECIFIED',
      'DOUBLE',
      'INTEGER',
      'CATEGORICAL',
      'DISCRETE',
    ]).annotate({ description: 'Required. The type of the parameter.' }),
  ),
}).annotate({ description: 'Represents a single hyperparameter to optimize.' })

export type GoogleCloudMlV1ParameterSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1ParameterSpecSchema
>

export const GoogleCloudMlV1HyperparameterSpecSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals(['ALGORITHM_UNSPECIFIED', 'GRID_SEARCH', 'RANDOM_SEARCH']).annotate({
      description:
        'Optional. The search algorithm specified for the hyperparameter tuning job. Uses the default AI Platform hyperparameter tuning algorithm if unspecified.',
    }),
  ),
  enableTrialEarlyStopping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates if the hyperparameter tuning job enables auto trial early stopping.',
    }),
  ),
  goal: Schema.optionalKey(
    Schema.Literals(['GOAL_TYPE_UNSPECIFIED', 'MAXIMIZE', 'MINIMIZE']).annotate({
      description:
        'Required. The type of goal to use for tuning. Available types are `MAXIMIZE` and `MINIMIZE`. Defaults to `MAXIMIZE`.',
    }),
  ),
  hyperparameterMetricTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The TensorFlow summary tag name to use for optimizing trials. For current versions of TensorFlow, this tag name should exactly match what is shown in TensorBoard, including all scopes. For versions of TensorFlow prior to 0.12, this should be only the tag passed to tf.Summary. By default, "training/hptuning/metric" will be used.',
    }),
  ),
  maxFailedTrials: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of failed trials that need to be seen before failing the hyperparameter tuning job. You can specify this field to override the default failing criteria for AI Platform hyperparameter tuning jobs. Defaults to zero, which means the service decides when a hyperparameter job should fail.',
    }),
  ),
  maxParallelTrials: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of training trials to run concurrently. You can reduce the time it takes to perform hyperparameter tuning by adding trials in parallel. However, each trail only benefits from the information gained in completed trials. That means that a trial does not get access to the results of trials running at the same time, which could reduce the quality of the overall optimization. Each trial will use the same scale tier and machine types. Defaults to one.',
    }),
  ),
  maxTrials: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. How many training trials should be attempted to optimize the specified hyperparameters. Defaults to one.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1ParameterSpecSchema).annotate({
      description: 'Required. The set of parameters to tune.',
    }),
  ),
  resumePreviousJobId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The prior hyperparameter tuning job id that users hope to continue with. The job id will be used to find the corresponding vizier study guid and resume the study.',
    }),
  ),
}).annotate({ description: 'Represents a set of hyperparameters to optimize.' })

export type GoogleCloudMlV1HyperparameterSpec = Schema.Schema.Type<
  typeof GoogleCloudMlV1HyperparameterSpecSchema
>

export const GoogleCloudMlV1PredictionInputSchema = Schema.Struct({
  batchSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Number of records per batch, defaults to 64. The service will buffer batch_size number of records in memory before invoking one Tensorflow prediction call internally. So take the record size and memory available into consideration when setting this parameter.',
    }),
  ),
  dataFormat: Schema.optionalKey(
    Schema.Literals([
      'DATA_FORMAT_UNSPECIFIED',
      'JSON',
      'TEXT',
      'TF_RECORD',
      'TF_RECORD_GZIP',
      'CSV',
    ]).annotate({ description: 'Required. The format of the input data files.' }),
  ),
  inputPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The Cloud Storage location of the input data files. May contain wildcards.',
    }),
  ),
  maxWorkerCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The maximum number of workers to be used for parallel processing. Defaults to 10 if not specified.',
    }),
  ),
  modelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use this field if you want to use the default version for the specified model. The string must use the following format: `"projects/YOUR_PROJECT/models/YOUR_MODEL"`',
    }),
  ),
  outputDataFormat: Schema.optionalKey(
    Schema.Literals([
      'DATA_FORMAT_UNSPECIFIED',
      'JSON',
      'TEXT',
      'TF_RECORD',
      'TF_RECORD_GZIP',
      'CSV',
    ]).annotate({ description: 'Optional. Format of the output data files, defaults to JSON.' }),
  ),
  outputPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The output Google Cloud Storage location.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Google Compute Engine region to run the prediction job in. See the available regions for AI Platform services.',
    }),
  ),
  runtimeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The AI Platform runtime version to use for this batch prediction. If not set, AI Platform will pick the runtime version used during the CreateVersion request for this model version, or choose the latest stable version when model version information is not available such as when the model is specified by uri.',
    }),
  ),
  signatureName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the signature defined in the SavedModel to use for this job. Please refer to [SavedModel](https://tensorflow.github.io/serving/serving_basic.html) for information about how to use signatures. Defaults to [DEFAULT_SERVING_SIGNATURE_DEF_KEY](https://www.tensorflow.org/api_docs/python/tf/saved_model/signature_constants) , which is "serving_default".',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use this field if you want to specify a Google Cloud Storage path for the model to use.',
    }),
  ),
  versionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use this field if you want to specify a version of the model to use. The string is formatted the same way as `model_version`, with the addition of the version information: `"projects/YOUR_PROJECT/models/YOUR_MODEL/versions/YOUR_VERSION"`',
    }),
  ),
}).annotate({ description: 'Represents input parameters for a prediction job.' })

export type GoogleCloudMlV1PredictionInput = Schema.Schema.Type<
  typeof GoogleCloudMlV1PredictionInputSchema
>

export const GoogleCloudMlV1PredictionOutputSchema = Schema.Struct({
  errorCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of data instances which resulted in errors.',
    }),
  ),
  nodeHours: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Node hours used by the batch prediction job.' }),
  ),
  outputPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The output Google Cloud Storage location provided at the job creation time.',
    }),
  ),
  predictionCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of generated predictions.' }),
  ),
}).annotate({ description: 'Represents results of a prediction job.' })

export type GoogleCloudMlV1PredictionOutput = Schema.Schema.Type<
  typeof GoogleCloudMlV1PredictionOutputSchema
>

export const GoogleCloudMlV1ReplicaConfigSchema = Schema.Struct({
  acceleratorConfig: Schema.optionalKey(
    GoogleCloudMlV1AcceleratorConfigSchema.annotate({
      description:
        'Represents the type and number of accelerators used by the replica. [Learn about restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu)',
    }),
  ),
  containerArgs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Arguments to the entrypoint command. The following rules apply for container_command and container_args: - If you do not supply command or args: The defaults defined in the Docker image are used. - If you supply a command but no args: The default EntryPoint and the default Cmd defined in the Docker image are ignored. Your command is run without any arguments. - If you supply only args: The default Entrypoint defined in the Docker image is run with the args that you supplied. - If you supply a command and args: The default Entrypoint and the default Cmd defined in the Docker image are ignored. Your command is run with your args. It cannot be set if custom container image is not provided. Note that this field and [TrainingInput.args] are mutually exclusive, i.e., both cannot be set at the same time.',
    }),
  ),
  containerCommand: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The command with which the replica's custom container is run. If provided, it will override default ENTRYPOINT of the docker image. If not provided, the docker image's ENTRYPOINT is used. It cannot be set if custom container image is not provided. Note that this field and [TrainingInput.args] are mutually exclusive, i.e., both cannot be set at the same time.",
    }),
  ),
  diskConfig: Schema.optionalKey(
    GoogleCloudMlV1DiskConfigSchema.annotate({
      description: 'Represents the configuration of disk options.',
    }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Docker image to run on the replica. This image must be in Container Registry. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
    }),
  ),
  tpuTfVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The AI Platform runtime version that includes a TensorFlow version matching the one used in the custom container. This field is required if the replica is a TPU worker that uses a custom container. Otherwise, do not specify this field. This must be a [runtime version that currently supports training with TPUs](/ml-engine/docs/tensorflow/runtime-version-list#tpu-support). Note that the version of TensorFlow included in a runtime version may differ from the numbering of the runtime version itself, because it may have a different [patch version](https://www.tensorflow.org/guide/version_compat#semantic_versioning_20). In this field, you must specify the runtime version (TensorFlow minor version). For example, if your custom container runs TensorFlow `1.x.y`, specify `1.x`.',
    }),
  ),
}).annotate({ description: 'Represents the configuration for a replica in a cluster.' })

export type GoogleCloudMlV1ReplicaConfig = Schema.Schema.Type<
  typeof GoogleCloudMlV1ReplicaConfigSchema
>

export const GoogleCloudMlV1SchedulingSchema = Schema.Struct({
  maxRunningTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The maximum job running time, expressed in seconds. The field can contain up to nine fractional digits, terminated by `s`. If not specified, this field defaults to `604800s` (seven days). If the training job is still running after this duration, AI Platform Training cancels it. The duration is measured from when the job enters the `RUNNING` state; therefore it does not overlap with the duration limited by Scheduling.max_wait_time. For example, if you want to ensure your job runs for no more than 2 hours, set this field to `7200s` (2 hours * 60 minutes / hour * 60 seconds / minute). If you submit your training job using the `gcloud` tool, you can [specify this field in a `config.yaml` file](/ai-platform/training/docs/training-jobs#formatting_your_configuration_parameters). For example: ```yaml trainingInput: scheduling: maxRunningTime: 7200s ```',
    }),
  ),
  maxWaitTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The maximum job wait time, expressed in seconds. The field can contain up to nine fractional digits, terminated by `s`. If not specified, there is no limit to the wait time. The minimum for this field is `1800s` (30 minutes). If the training job has not entered the `RUNNING` state after this duration, AI Platform Training cancels it. After the job begins running, it can no longer be cancelled due to the maximum wait time. Therefore the duration limited by this field does not overlap with the duration limited by Scheduling.max_running_time. For example, if the job temporarily stops running and retries due to a [VM restart](/ai-platform/training/docs/overview#restarts), this cannot lead to a maximum wait time cancellation. However, independently of this constraint, AI Platform Training might stop a job if there are too many retries due to exhausted resources in a region. The following example describes how you might use this field: To cancel your job if it doesn't start running within 1 hour, set this field to `3600s` (1 hour * 60 minutes / hour * 60 seconds / minute). If the job is still in the `QUEUED` or `PREPARING` state after an hour of waiting, AI Platform Training cancels the job. If you submit your training job using the `gcloud` tool, you can [specify this field in a `config.yaml` file](/ai-platform/training/docs/training-jobs#formatting_your_configuration_parameters). For example: ```yaml trainingInput: scheduling: maxWaitTime: 3600s ```",
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Job scheduling will be based on this priority, which in the range [0, 1000]. The bigger the number, the higher the priority. Default to 0 if not set. If there are multiple jobs requesting same type of accelerators, the high priority job will be scheduled prior to ones with low priority.',
    }),
  ),
}).annotate({ description: 'All parameters related to scheduling of training jobs.' })

export type GoogleCloudMlV1Scheduling = Schema.Schema.Type<typeof GoogleCloudMlV1SchedulingSchema>

export const GoogleCloudMlV1TrainingInputSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. Command-line arguments passed to the training application when it starts. If your job uses a custom container, then the arguments are passed to the container's `ENTRYPOINT` command.",
    }),
  ),
  enableWebAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether you want AI Platform Training to enable [interactive shell access](https://cloud.google.com/ai-platform/training/docs/monitor-debug-interactive-shell) to training containers. If set to `true`, you can access interactive shells at the URIs given by TrainingOutput.web_access_uris or HyperparameterOutput.web_access_uris (within TrainingOutput.trials).',
    }),
  ),
  encryptionConfig: Schema.optionalKey(
    GoogleCloudMlV1EncryptionConfigSchema.annotate({
      description:
        "Optional. Options for using customer-managed encryption keys (CMEK) to protect resources created by a training job, instead of using Google's default encryption. If this is set, then all resources created by the training job will be encrypted with the customer-managed encryption key that you specify. [Learn how and when to use CMEK with AI Platform Training](/ai-platform/training/docs/cmek).",
    }),
  ),
  evaluatorConfig: Schema.optionalKey(
    GoogleCloudMlV1ReplicaConfigSchema.annotate({
      description:
        'Optional. The configuration for evaluators. You should only set `evaluatorConfig.acceleratorConfig` if `evaluatorType` is set to a Compute Engine machine type. [Learn about restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu) Set `evaluatorConfig.imageUri` only if you build a custom image for your evaluator. If `evaluatorConfig.imageUri` has not been set, AI Platform uses the value of `masterConfig.imageUri`. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
    }),
  ),
  evaluatorCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The number of evaluator replicas to use for the training job. Each replica in the cluster will be of the type specified in `evaluator_type`. This value can only be used when `scale_tier` is set to `CUSTOM`. If you set this value, you must also set `evaluator_type`. The default value is zero.',
    }),
  ),
  evaluatorType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies the type of virtual machine to use for your training job's evaluator nodes. The supported values are the same as those described in the entry for `masterType`. This value must be consistent with the category of machine type that `masterType` uses. In other words, both must be Compute Engine machine types or both must be legacy machine types. This value must be present when `scaleTier` is set to `CUSTOM` and `evaluatorCount` is greater than zero.",
    }),
  ),
  hyperparameters: Schema.optionalKey(
    GoogleCloudMlV1HyperparameterSpecSchema.annotate({
      description: 'Optional. The set of Hyperparameters to tune.',
    }),
  ),
  jobDir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A Google Cloud Storage path in which to store training outputs and other data needed for training. This path is passed to your TensorFlow program as the '--job-dir' command-line argument. The benefit of specifying this field is that Cloud ML validates the path for use in training.",
    }),
  ),
  masterConfig: Schema.optionalKey(
    GoogleCloudMlV1ReplicaConfigSchema.annotate({
      description:
        'Optional. The configuration for your master worker. You should only set `masterConfig.acceleratorConfig` if `masterType` is set to a Compute Engine machine type. Learn about [restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu) Set `masterConfig.imageUri` only if you build a custom image. Only one of `masterConfig.imageUri` and `runtimeVersion` should be set. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
    }),
  ),
  masterType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies the type of virtual machine to use for your training job's master worker. You must specify this field when `scaleTier` is set to `CUSTOM`. You can use certain Compute Engine machine types directly in this field. See the [list of compatible Compute Engine machine types](/ai-platform/training/docs/machine-types#compute-engine-machine-types). Alternatively, you can use the certain legacy machine types in this field. See the [list of legacy machine types](/ai-platform/training/docs/machine-types#legacy-machine-types). Finally, if you want to use a TPU for training, specify `cloud_tpu` in this field. Learn more about the [special configuration options for training with TPUs](/ai-platform/training/docs/using-tpus#configuring_a_custom_tpu_machine).",
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The full name of the [Compute Engine network](/vpc/docs/vpc) to which the Job is peered. For example, `projects/12345/global/networks/myVPC`. The format of this field is `projects/{project}/global/networks/{network}`, where {project} is a project number (like `12345`) and {network} is network name. Private services access must already be configured for the network. If left unspecified, the Job is not peered with any network. [Learn about using VPC Network Peering.](/ai-platform/training/docs/vpc-peering).',
    }),
  ),
  packageUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The Google Cloud Storage location of the packages with the training program and any additional dependencies. The maximum number of package URIs is 100.',
    }),
  ),
  parameterServerConfig: Schema.optionalKey(
    GoogleCloudMlV1ReplicaConfigSchema.annotate({
      description:
        'Optional. The configuration for parameter servers. You should only set `parameterServerConfig.acceleratorConfig` if `parameterServerType` is set to a Compute Engine machine type. [Learn about restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu) Set `parameterServerConfig.imageUri` only if you build a custom image for your parameter server. If `parameterServerConfig.imageUri` has not been set, AI Platform uses the value of `masterConfig.imageUri`. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
    }),
  ),
  parameterServerCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The number of parameter server replicas to use for the training job. Each replica in the cluster will be of the type specified in `parameter_server_type`. This value can only be used when `scale_tier` is set to `CUSTOM`. If you set this value, you must also set `parameter_server_type`. The default value is zero.',
    }),
  ),
  parameterServerType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies the type of virtual machine to use for your training job's parameter server. The supported values are the same as those described in the entry for `master_type`. This value must be consistent with the category of machine type that `masterType` uses. In other words, both must be Compute Engine machine types or both must be legacy machine types. This value must be present when `scaleTier` is set to `CUSTOM` and `parameter_server_count` is greater than zero.",
    }),
  ),
  pythonModule: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The Python module name to run after installing the packages.',
    }),
  ),
  pythonVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The version of Python used in training. You must either specify this field or specify `masterConfig.imageUri`. The following Python versions are available: * Python '3.7' is available when `runtime_version` is set to '1.15' or later. * Python '3.5' is available when `runtime_version` is set to a version from '1.4' to '1.14'. * Python '2.7' is available when `runtime_version` is set to '1.15' or earlier. Read more about the Python versions available for [each runtime version](/ml-engine/docs/runtime-version-list).",
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The region to run the training job in. See the [available regions](/ai-platform/training/docs/regions) for AI Platform Training.',
    }),
  ),
  runtimeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The AI Platform runtime version to use for training. You must either specify this field or specify `masterConfig.imageUri`. For more information, see the [runtime version list](/ai-platform/training/docs/runtime-version-list) and learn [how to manage runtime versions](/ai-platform/training/docs/versioning).',
    }),
  ),
  scaleTier: Schema.optionalKey(
    Schema.Literals([
      'BASIC',
      'STANDARD_1',
      'PREMIUM_1',
      'BASIC_GPU',
      'BASIC_TPU',
      'CUSTOM',
    ]).annotate({
      description:
        'Required. Specifies the machine types, the number of replicas for workers and parameter servers.',
    }),
  ),
  scheduling: Schema.optionalKey(
    GoogleCloudMlV1SchedulingSchema.annotate({
      description: 'Optional. Scheduling options for a training job.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The email address of a service account to use when running the training appplication. You must have the `iam.serviceAccounts.actAs` permission for the specified service account. In addition, the AI Platform Training Google-managed service account must have the `roles/iam.serviceAccountAdmin` role for the specified service account. [Learn more about configuring a service account.](/ai-platform/training/docs/custom-service-account) If not specified, the AI Platform Training Google-managed service account is used by default.',
    }),
  ),
  useChiefInTfConfig: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Use `chief` instead of `master` in the `TF_CONFIG` environment variable when training with a custom container. Defaults to `false`. [Learn more about this field.](/ai-platform/training/docs/distributed-training-details#chief-versus-master) This field has no effect for training jobs that don't use a custom container.",
    }),
  ),
  workerConfig: Schema.optionalKey(
    GoogleCloudMlV1ReplicaConfigSchema.annotate({
      description:
        'Optional. The configuration for workers. You should only set `workerConfig.acceleratorConfig` if `workerType` is set to a Compute Engine machine type. [Learn about restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu) Set `workerConfig.imageUri` only if you build a custom image for your worker. If `workerConfig.imageUri` has not been set, AI Platform uses the value of `masterConfig.imageUri`. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
    }),
  ),
  workerCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The number of worker replicas to use for the training job. Each replica in the cluster will be of the type specified in `worker_type`. This value can only be used when `scale_tier` is set to `CUSTOM`. If you set this value, you must also set `worker_type`. The default value is zero.',
    }),
  ),
  workerType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies the type of virtual machine to use for your training job's worker nodes. The supported values are the same as those described in the entry for `masterType`. This value must be consistent with the category of machine type that `masterType` uses. In other words, both must be Compute Engine machine types or both must be legacy machine types. If you use `cloud_tpu` for this value, see special instructions for [configuring a custom TPU machine](/ml-engine/docs/tensorflow/using-tpus#configuring_a_custom_tpu_machine). This value must be present when `scaleTier` is set to `CUSTOM` and `workerCount` is greater than zero.",
    }),
  ),
}).annotate({
  description:
    'Represents input parameters for a training job. When using the gcloud command to submit your training job, you can specify the input parameters as command-line arguments and/or in a YAML configuration file referenced from the --config command-line argument. For details, see the guide to [submitting a training job](/ai-platform/training/docs/training-jobs).',
})

export type GoogleCloudMlV1TrainingInput = Schema.Schema.Type<
  typeof GoogleCloudMlV1TrainingInputSchema
>

export const GoogleCloudMlV1TrainingOutputSchema = Schema.Struct({
  builtInAlgorithmOutput: Schema.optionalKey(
    GoogleCloudMlV1BuiltInAlgorithmOutputSchema.annotate({
      description:
        'Details related to built-in algorithms jobs. Only set for built-in algorithms jobs.',
    }),
  ),
  completedTrialCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of hyperparameter tuning trials that completed successfully. Only set for hyperparameter tuning jobs.',
    }),
  ),
  consumedMLUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of ML units consumed by the job.' }),
  ),
  hyperparameterMetricTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The TensorFlow summary tag name used for optimizing hyperparameter tuning trials. See [`HyperparameterSpec.hyperparameterMetricTag`](#HyperparameterSpec.FIELDS.hyperparameter_metric_tag) for more information. Only set for hyperparameter tuning jobs.',
    }),
  ),
  isBuiltInAlgorithmJob: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this job is a built-in Algorithm job.' }),
  ),
  isHyperparameterTuningJob: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this job is a hyperparameter tuning job.' }),
  ),
  trials: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1HyperparameterOutputSchema).annotate({
      description:
        'Results for individual Hyperparameter trials. Only set for hyperparameter tuning jobs.',
    }),
  ),
  webAccessUris: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Output only. URIs for accessing [interactive shells](https://cloud.google.com/ai-platform/training/docs/monitor-debug-interactive-shell) (one URI for each training node). Only available if training_input.enable_web_access is `true`. The keys are names of each node in the training job; for example, `master-replica-0` for the master node, `worker-replica-0` for the first worker, and `ps-replica-0` for the first parameter server. The values are the URIs for each node's interactive shell.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents results of a training job. Output only.' })

export type GoogleCloudMlV1TrainingOutput = Schema.Schema.Type<
  typeof GoogleCloudMlV1TrainingOutputSchema
>

export const GoogleCloudMlV1JobSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. When the job was created.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. When the job processing was completed.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The details of a failure or a cancellation.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a job from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform job updates in order to avoid race conditions: An `etag` is returned in the response to `GetJob`, and systems are expected to put that etag in the request to `UpdateJob` to ensure that their change will be applied to the same version of the job.',
    }),
  ),
  jobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The user-specified id of the job.' }),
  ),
  jobPosition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. It's only effect when the job is in QUEUED state. If it's positive, it indicates the job's position in the job scheduler. It's 0 when the job is already scheduled.",
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. One or more labels that you can add, to organize your jobs. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels.',
    }),
  ),
  predictionInput: Schema.optionalKey(
    GoogleCloudMlV1PredictionInputSchema.annotate({
      description: 'Input parameters to create a prediction job.',
    }),
  ),
  predictionOutput: Schema.optionalKey(
    GoogleCloudMlV1PredictionOutputSchema.annotate({
      description: 'The current prediction job result.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. When the job processing was started.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'QUEUED',
      'PREPARING',
      'RUNNING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLING',
      'CANCELLED',
    ]).annotate({ description: 'Output only. The detailed state of a job.' }),
  ),
  trainingInput: Schema.optionalKey(
    GoogleCloudMlV1TrainingInputSchema.annotate({
      description: 'Input parameters to create a training job.',
    }),
  ),
  trainingOutput: Schema.optionalKey(
    GoogleCloudMlV1TrainingOutputSchema.annotate({
      description: 'The current training job result.',
    }),
  ),
}).annotate({ description: 'Represents a training or prediction job.' })

export type GoogleCloudMlV1Job = Schema.Schema.Type<typeof GoogleCloudMlV1JobSchema>

export const GoogleCloudMlV1ListJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1JobSchema).annotate({ description: 'The list of jobs.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
    }),
  ),
}).annotate({ description: 'Response message for the ListJobs method.' })

export type GoogleCloudMlV1ListJobsResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1ListJobsResponseSchema
>

export const GoogleCloudMlV1LocationSchema = Schema.Struct({
  capabilities: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1CapabilitySchema).annotate({
      description: 'Capabilities available in the location.',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type GoogleCloudMlV1Location = Schema.Schema.Type<typeof GoogleCloudMlV1LocationSchema>

export const GoogleCloudMlV1ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1LocationSchema).annotate({
      description: 'Locations where at least one type of CMLE capability is available.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
    }),
  ),
})

export type GoogleCloudMlV1ListLocationsResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1ListLocationsResponseSchema
>

export const GoogleCloudMlV1ManualScalingSchema = Schema.Struct({
  nodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of nodes to allocate for this model. These nodes are always up, starting from the time the model is deployed, so the cost of operating this model will be proportional to `nodes` * number of hours since last billing cycle plus the cost for each prediction performed.',
    }),
  ),
}).annotate({ description: 'Options for manually scaling a model.' })

export type GoogleCloudMlV1ManualScaling = Schema.Schema.Type<
  typeof GoogleCloudMlV1ManualScalingSchema
>

export const GoogleCloudMlV1RequestLoggingConfigSchema = Schema.Struct({
  bigqueryTableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Fully qualified BigQuery table name in the following format: " project_id.dataset_name.table_name" The specified table must already exist, and the "Cloud ML Service Agent" for your project must have permission to write to it. The table must have the following [schema](/bigquery/docs/schemas): Field nameType Mode model STRING REQUIRED model_version STRING REQUIRED time TIMESTAMP REQUIRED raw_data STRING REQUIRED raw_prediction STRING NULLABLE groundtruth STRING NULLABLE ',
    }),
  ),
  samplingPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of requests to be logged, expressed as a fraction from 0 to 1. For example, if you want to log 10% of requests, enter `0.1`. The sampling window is the lifetime of the model version. Defaults to 0.',
    }),
  ),
}).annotate({
  description:
    'Configuration for logging request-response pairs to a BigQuery table. Online prediction requests to a model version and the responses to these requests are converted to raw strings and saved to the specified BigQuery table. Logging is constrained by [BigQuery quotas and limits](/bigquery/quotas). If your project exceeds BigQuery quotas or limits, AI Platform Prediction does not log request-response pairs, but it continues to serve predictions. If you are using [continuous evaluation](/ml-engine/docs/continuous-evaluation/), you do not need to specify this configuration manually. Setting up continuous evaluation automatically enables logging of request-response pairs.',
})

export type GoogleCloudMlV1RequestLoggingConfig = Schema.Schema.Type<
  typeof GoogleCloudMlV1RequestLoggingConfigSchema
>

export const GoogleCloudMlV1RouteMapSchema = Schema.Struct({
  health: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'HTTP path on the container to send health checkss to. AI Platform Prediction intermittently sends GET requests to this path on the container\'s IP address and port to check that the container is healthy. Read more about [health checks](/ai-platform/prediction/docs/custom-container-requirements#checks). For example, if you set this field to `/bar`, then AI Platform Prediction intermittently sends a GET request to the `/bar` path on the port of your container specified by the first value of Version.container.ports. If you don\'t specify this field, it defaults to the following value: /v1/models/ MODEL/versions/VERSION The placeholders in this value are replaced as follows: * MODEL: The name of the parent Model. This does not include the "projects/PROJECT_ID/models/" prefix that the API returns in output; it is the bare model name, as provided to projects.models.create. * VERSION: The name of the model version. This does not include the "projects/PROJECT_ID /models/MODEL/versions/" prefix that the API returns in output; it is the bare version name, as provided to projects.models.versions.create.',
    }),
  ),
  predict: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'HTTP path on the container to send prediction requests to. AI Platform Prediction forwards requests sent using projects.predict to this path on the container\'s IP address and port. AI Platform Prediction then returns the container\'s response in the API response. For example, if you set this field to `/foo`, then when AI Platform Prediction receives a prediction request, it forwards the request body in a POST request to the `/foo` path on the port of your container specified by the first value of Version.container.ports. If you don\'t specify this field, it defaults to the following value: /v1/models/MODEL/versions/VERSION:predict The placeholders in this value are replaced as follows: * MODEL: The name of the parent Model. This does not include the "projects/PROJECT_ID/models/" prefix that the API returns in output; it is the bare model name, as provided to projects.models.create. * VERSION: The name of the model version. This does not include the "projects/PROJECT_ID/models/MODEL/versions/" prefix that the API returns in output; it is the bare version name, as provided to projects.models.versions.create.',
    }),
  ),
}).annotate({
  description:
    'Specifies HTTP paths served by a custom container. AI Platform Prediction sends requests to these paths on the container; the custom container must run an HTTP server that responds to these requests with appropriate responses. Read [Custom container requirements](/ai-platform/prediction/docs/custom-container-requirements) for details on how to create your container image to meet these requirements.',
})

export type GoogleCloudMlV1RouteMap = Schema.Schema.Type<typeof GoogleCloudMlV1RouteMapSchema>

export const GoogleCloudMlV1VersionSchema = Schema.Struct({
  acceleratorConfig: Schema.optionalKey(
    GoogleCloudMlV1AcceleratorConfigSchema.annotate({
      description:
        'Optional. Accelerator config for using GPUs for online prediction (beta). Only specify this field if you have specified a Compute Engine (N1) machine type in the `machineType` field. Learn more about [using GPUs for online prediction](/ml-engine/docs/machine-types-online-prediction#gpus).',
    }),
  ),
  autoScaling: Schema.optionalKey(
    GoogleCloudMlV1AutoScalingSchema.annotate({
      description:
        "Automatically scale the number of nodes used to serve the model in response to increases and decreases in traffic. Care should be taken to ramp up traffic according to the model's ability to scale or you will start seeing increases in latency and 429 response codes.",
    }),
  ),
  container: Schema.optionalKey(
    GoogleCloudMlV1ContainerSpecSchema.annotate({
      description:
        'Optional. Specifies a custom container to use for serving predictions. If you specify this field, then `machineType` is required. If you specify this field, then `deploymentUri` is optional. If you specify this field, then you must not specify `runtimeVersion`, `packageUris`, `framework`, `pythonVersion`, or `predictionClass`.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time the version was created.' }),
  ),
  deploymentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage URI of a directory containing trained model artifacts to be used to create the model version. See the [guide to deploying models](/ai-platform/prediction/docs/deploying-models) for more information. The total number of files under this directory must not exceed 1000. During projects.models.versions.create, AI Platform Prediction copies all files from the specified directory to a location managed by the service. From then on, AI Platform Prediction uses these copies of the model artifacts to serve predictions, not the original files in Cloud Storage, so this location is useful only as a historical record. If you specify container, then this field is optional. Otherwise, it is required. Learn [how to use this field with a custom container](/ai-platform/prediction/docs/custom-container-requirements#artifacts).',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The description specified for the version when it was created.',
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The details of a failure or a cancellation.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a model from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform model updates in order to avoid race conditions: An `etag` is returned in the response to `GetVersion`, and systems are expected to put that etag in the request to `UpdateVersion` to ensure that their change will be applied to the model as intended.',
    }),
  ),
  explanationConfig: Schema.optionalKey(
    GoogleCloudMlV1ExplanationConfigSchema.annotate({
      description:
        "Optional. Configures explainability features on the model's version. Some explanation features require additional metadata to be loaded as part of the model payload.",
    }),
  ),
  framework: Schema.optionalKey(
    Schema.Literals(['FRAMEWORK_UNSPECIFIED', 'TENSORFLOW', 'SCIKIT_LEARN', 'XGBOOST']).annotate({
      description:
        "Optional. The machine learning framework AI Platform uses to train this version of the model. Valid values are `TENSORFLOW`, `SCIKIT_LEARN`, `XGBOOST`. If you do not specify a framework, AI Platform will analyze files in the deployment_uri to determine a framework. If you choose `SCIKIT_LEARN` or `XGBOOST`, you must also set the runtime version of the model to 1.4 or greater. Do **not** specify a framework if you're deploying a [custom prediction routine](/ai-platform/prediction/docs/custom-prediction-routines) or if you're using a [custom container](/ai-platform/prediction/docs/use-custom-container).",
    }),
  ),
  isDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. If true, this version will be used to handle prediction requests that do not specify a version. You can change the default version by calling projects.methods.versions.setDefault.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. One or more labels that you can add, to organize your model versions. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels. Note that this field is not updatable for mls1* models.',
    }),
  ),
  lastMigrationModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The [AI Platform (Unified) `Model`](https://cloud.google.com/ai-platform-unified/docs/reference/rest/v1beta1/projects.locations.models) ID for the last [model migration](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
      readOnly: true,
    }),
  ),
  lastMigrationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The last time this version was successfully [migrated to AI Platform (Unified)](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
      readOnly: true,
    }),
  ),
  lastUseTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the version was last used for prediction.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The type of machine on which to serve the model. Currently only applies to online prediction service. To learn about valid values for this field, read [Choosing a machine type for online prediction](/ai-platform/prediction/docs/machine-types-online-prediction). If this field is not specified and you are using a [regional endpoint](/ai-platform/prediction/docs/regional-endpoints), then the machine type defaults to `n1-standard-2`. If this field is not specified and you are using the global endpoint (`ml.googleapis.com`), then the machine type defaults to `mls1-c1-m2`.',
    }),
  ),
  manualScaling: Schema.optionalKey(
    GoogleCloudMlV1ManualScalingSchema.annotate({
      description:
        'Manually select the number of nodes to use for serving the model. You should generally use `auto_scaling` with an appropriate `min_nodes` instead, but this option is available if you want more predictable billing. Beware that latency and error rates will increase if the traffic exceeds that capability of the system to serve it based on the selected number of nodes.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name specified for the version when it was created. The version name must be unique within the model it is created in.',
    }),
  ),
  packageUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Cloud Storage paths (`gs://…`) of packages for [custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines) or [scikit-learn pipelines with custom code](/ml-engine/docs/scikit/exporting-for-prediction#custom-pipeline-code). For a custom prediction routine, one of these packages must contain your Predictor class (see [`predictionClass`](#Version.FIELDS.prediction_class)). Additionally, include any dependencies used by your Predictor or scikit-learn pipeline uses that are not already included in your selected [runtime version](/ml-engine/docs/tensorflow/runtime-version-list). If you specify this field, you must also set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater.',
    }),
  ),
  predictionClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The fully qualified name (module_name.class_name) of a class that implements the Predictor interface described in this reference field. The module containing this class should be included in a package provided to the [`packageUris` field](#Version.FIELDS.package_uris). Specify this field if and only if you are deploying a [custom prediction routine (beta)](/ml-engine/docs/tensorflow/custom-prediction-routines). If you specify this field, you must set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater and you must set `machineType` to a [legacy (MLS1) machine type](/ml-engine/docs/machine-types-online-prediction). The following code sample provides the Predictor interface: class Predictor(object): """Interface for constructing custom predictors.""" def predict(self, instances, **kwargs): """Performs custom prediction. Instances are the decoded values from the request. They have already been deserialized from JSON. Args: instances: A list of prediction input instances. **kwargs: A dictionary of keyword args provided as additional fields on the predict request body. Returns: A list of outputs containing the prediction results. This list must be JSON serializable. """ raise NotImplementedError() @classmethod def from_path(cls, model_dir): """Creates an instance of Predictor using the given path. Loading of the predictor should be done in this method. Args: model_dir: The local directory that contains the exported model file along with any additional files uploaded when creating the version resource. Returns: An instance implementing this Predictor class. """ raise NotImplementedError() Learn more about [the Predictor interface and custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines).',
    }),
  ),
  pythonVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The version of Python used in prediction. The following Python versions are available: * Python '3.7' is available when `runtime_version` is set to '1.15' or later. * Python '3.5' is available when `runtime_version` is set to a version from '1.4' to '1.14'. * Python '2.7' is available when `runtime_version` is set to '1.15' or earlier. Read more about the Python versions available for [each runtime version](/ml-engine/docs/runtime-version-list).",
    }),
  ),
  requestLoggingConfig: Schema.optionalKey(
    GoogleCloudMlV1RequestLoggingConfigSchema.annotate({
      description:
        'Optional. *Only* specify this field in a projects.models.versions.patch request. Specifying it in a projects.models.versions.create request has no effect. Configures the request-response pair logging on predictions from this Version.',
    }),
  ),
  routes: Schema.optionalKey(
    GoogleCloudMlV1RouteMapSchema.annotate({
      description:
        'Optional. Specifies paths on a custom container\'s HTTP server where AI Platform Prediction sends certain requests. If you specify this field, then you must also specify the `container` field. If you specify the `container` field and do not specify this field, it defaults to the following: ```json { "predict": "/v1/models/MODEL/versions/VERSION:predict", "health": "/v1/models/MODEL/versions/VERSION" } ``` See RouteMap for more details about these default values.',
    }),
  ),
  runtimeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The AI Platform runtime version to use for this deployment. For more information, see the [runtime version list](/ml-engine/docs/runtime-version-list) and [how to manage runtime versions](/ml-engine/docs/versioning).',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies the service account for resource access control. If you specify this field, then you must also specify either the `containerSpec` or the `predictionClass` field. Learn more about [using a custom service account](/ai-platform/prediction/docs/custom-service-account).',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'READY', 'CREATING', 'FAILED', 'DELETING', 'UPDATING']).annotate({
      description: 'Output only. The state of a version.',
    }),
  ),
}).annotate({
  description:
    'Represents a version of the model. Each version is a trained model deployed in the cloud, ready to handle prediction requests. A model can have multiple versions. You can get information about all of the versions of a given model by calling projects.models.versions.list.',
})

export type GoogleCloudMlV1Version = Schema.Schema.Type<typeof GoogleCloudMlV1VersionSchema>

export const GoogleCloudMlV1ModelSchema = Schema.Struct({
  defaultVersion: Schema.optionalKey(
    GoogleCloudMlV1VersionSchema.annotate({
      description:
        'Output only. The default version of the model. This version will be used to handle prediction requests that do not specify a version. You can change the default version by calling projects.models.versions.setDefault.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The description specified for the model when it was created.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a model from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform model updates in order to avoid race conditions: An `etag` is returned in the response to `GetModel`, and systems are expected to put that etag in the request to `UpdateModel` to ensure that their change will be applied to the model as intended.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. One or more labels that you can add, to organize your models. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels. Note that this field is not updatable for mls1* models.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name specified for the model when it was created. The model name must be unique within the project it is created in.',
    }),
  ),
  onlinePredictionConsoleLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, online prediction nodes send `stderr` and `stdout` streams to Cloud Logging. These can be more verbose than the standard access logs (see `onlinePredictionLogging`) and can incur higher cost. However, they are helpful for debugging. Note that [logs may incur a cost](/stackdriver/pricing), especially if your project receives prediction requests at a high QPS. Estimate your costs before enabling this option. Default is false.',
    }),
  ),
  onlinePredictionLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, online prediction access logs are sent to Cloud Logging. These logs are like standard server access logs, containing information like timestamp and latency for each request. Note that [logs may incur a cost](/stackdriver/pricing), especially if your project receives prediction requests at a high queries per second rate (QPS). Estimate your costs before enabling this option. Default is false.',
    }),
  ),
  regions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. The list of regions where the model is going to be deployed. Only one region per model is supported. Defaults to 'us-central1' if nothing is set. See the available regions for AI Platform services. Note: * No matter where a model is deployed, it can always be accessed by users from anywhere, both for online and batch prediction. * The region for a batch prediction job is set by the region field when submitting the batch prediction job and does not take its value from this field.",
    }),
  ),
}).annotate({
  description:
    'Represents a machine learning solution. A model can have multiple versions, each of which is a deployed, trained model ready to receive prediction requests. The model itself is just a container.',
})

export type GoogleCloudMlV1Model = Schema.Schema.Type<typeof GoogleCloudMlV1ModelSchema>

export const GoogleCloudMlV1ListModelsResponseSchema = Schema.Struct({
  models: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1ModelSchema).annotate({ description: 'The list of models.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
    }),
  ),
}).annotate({ description: 'Response message for the ListModels method.' })

export type GoogleCloudMlV1ListModelsResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1ListModelsResponseSchema
>

export const GoogleCloudMlV1ListOptimalTrialsRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for the ListTrials service method.',
})

export type GoogleCloudMlV1ListOptimalTrialsRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1ListOptimalTrialsRequestSchema
>

export const GoogleCloudMlV1TrialSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The identifier of the client that originally requested this trial.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. Time at which the trial's status changed to COMPLETED.",
      readOnly: true,
    }),
  ),
  finalMeasurement: Schema.optionalKey(
    GoogleCloudMlV1MeasurementSchema.annotate({
      description: 'The final measurement containing the objective value.',
    }),
  ),
  infeasibleReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A human readable string describing why the trial is infeasible. This should only be set if trial_infeasible is true.',
      readOnly: true,
    }),
  ),
  measurements: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1MeasurementSchema).annotate({
      description:
        'A list of measurements that are strictly lexicographically ordered by their induced tuples (steps, elapsed_time). These are used for early stopping computations.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the trial assigned by the service.',
      readOnly: true,
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1TrialParameterSchema).annotate({
      description: 'The parameters of the trial.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the trial was started.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'REQUESTED', 'ACTIVE', 'COMPLETED', 'STOPPING']).annotate(
      { description: 'The detailed state of a trial.' },
    ),
  ),
  trialInfeasible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. If true, the parameters in this trial are not attempted again.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A message representing a trial.' })

export type GoogleCloudMlV1Trial = Schema.Schema.Type<typeof GoogleCloudMlV1TrialSchema>

export const GoogleCloudMlV1ListOptimalTrialsResponseSchema = Schema.Struct({
  trials: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1TrialSchema).annotate({
      description:
        'The pareto-optimal trials for multiple objective study or the optimal trial for single objective study. The definition of pareto-optimal can be checked in wiki page. https://en.wikipedia.org/wiki/Pareto_efficiency',
    }),
  ),
}).annotate({ description: 'The response message for the ListOptimalTrials method.' })

export type GoogleCloudMlV1ListOptimalTrialsResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1ListOptimalTrialsResponseSchema
>

export const GoogleCloudMlV1StudyConfigSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals([
      'ALGORITHM_UNSPECIFIED',
      'GAUSSIAN_PROCESS_BANDIT',
      'GRID_SEARCH',
      'RANDOM_SEARCH',
    ]).annotate({ description: 'The search algorithm specified for the study.' }),
  ),
  automatedStoppingConfig: Schema.optionalKey(
    GoogleCloudMlV1AutomatedStoppingConfigSchema.annotate({
      description: 'Configuration for automated stopping of unpromising Trials.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1StudyConfigMetricSpecSchema).annotate({
      description: 'Metric specs for the study.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1StudyConfigParameterSpecSchema).annotate({
      description: 'Required. The set of parameters to tune.',
    }),
  ),
}).annotate({ description: 'Represents configuration of a study.' })

export type GoogleCloudMlV1StudyConfig = Schema.Schema.Type<typeof GoogleCloudMlV1StudyConfigSchema>

export const GoogleCloudMlV1StudySchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the study was created.',
      readOnly: true,
    }),
  ),
  inactiveReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A human readable reason why the Study is inactive. This should be empty if a study is ACTIVE or COMPLETED.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The name of a study.', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE', 'COMPLETED']).annotate({
      description: 'Output only. The detailed state of a study.',
      readOnly: true,
    }),
  ),
  studyConfig: Schema.optionalKey(
    GoogleCloudMlV1StudyConfigSchema.annotate({
      description: 'Required. Configuration of the study.',
    }),
  ),
}).annotate({ description: 'A message representing a Study.' })

export type GoogleCloudMlV1Study = Schema.Schema.Type<typeof GoogleCloudMlV1StudySchema>

export const GoogleCloudMlV1ListStudiesResponseSchema = Schema.Struct({
  studies: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1StudySchema).annotate({
      description: 'The studies associated with the project.',
    }),
  ),
})

export type GoogleCloudMlV1ListStudiesResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1ListStudiesResponseSchema
>

export const GoogleCloudMlV1ListTrialsResponseSchema = Schema.Struct({
  trials: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1TrialSchema).annotate({
      description: 'The trials associated with the study.',
    }),
  ),
}).annotate({ description: 'The response message for the ListTrials method.' })

export type GoogleCloudMlV1ListTrialsResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1ListTrialsResponseSchema
>

export const GoogleCloudMlV1ListVersionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1VersionSchema).annotate({ description: 'The list of versions.' }),
  ),
}).annotate({ description: 'Response message for the ListVersions method.' })

export type GoogleCloudMlV1ListVersionsResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1ListVersionsResponseSchema
>

export const GoogleCloudMlV1OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the operation was submitted.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time operation processing completed.' }),
  ),
  isCancellationRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether a request to cancel this operation has been made.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The user labels, inherited from the model or the model version being operated on.',
    }),
  ),
  modelName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Contains the name of the model associated with the operation.',
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_TYPE_UNSPECIFIED',
      'CREATE_VERSION',
      'DELETE_VERSION',
      'DELETE_MODEL',
      'UPDATE_MODEL',
      'UPDATE_VERSION',
      'UPDATE_CONFIG',
    ]).annotate({ description: 'The operation type.' }),
  ),
  projectNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Contains the project number associated with the operation.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time operation processing started.' }),
  ),
  version: Schema.optionalKey(
    GoogleCloudMlV1VersionSchema.annotate({
      description: 'Contains the version associated with the operation.',
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type GoogleCloudMlV1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudMlV1OperationMetadataSchema
>

export const GoogleCloudMlV1PredictRequestSchema = Schema.Struct({
  httpBody: Schema.optionalKey(
    GoogleApiHttpBodySchema.annotate({
      description:
        ' Required. The prediction request body. Refer to the [request body details section](#request-body-details) for more information on how to structure your request.',
    }),
  ),
}).annotate({ description: 'Request for predictions to be issued against a trained model.' })

export type GoogleCloudMlV1PredictRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1PredictRequestSchema
>

export const GoogleCloudMlV1SetDefaultVersionRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for the SetDefaultVersion request.',
})

export type GoogleCloudMlV1SetDefaultVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1SetDefaultVersionRequestSchema
>

export const GoogleCloudMlV1StopTrialRequestSchema = Schema.Struct({})

export type GoogleCloudMlV1StopTrialRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1StopTrialRequestSchema
>

export const GoogleCloudMlV1SuggestTrialsMetadataSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the client that is requesting the suggestion.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time operation was submitted.' }),
  ),
  study: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the study that the trial belongs to.' }),
  ),
  suggestionCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of suggestions requested.',
    }),
  ),
}).annotate({
  description:
    'Metadata field of a google.longrunning.Operation associated with a SuggestTrialsRequest.',
})

export type GoogleCloudMlV1SuggestTrialsMetadata = Schema.Schema.Type<
  typeof GoogleCloudMlV1SuggestTrialsMetadataSchema
>

export const GoogleCloudMlV1SuggestTrialsRequestSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The identifier of the client that is requesting the suggestion. If multiple SuggestTrialsRequests have the same `client_id`, the service will return the identical suggested trial if the trial is pending, and provide a new trial if the last suggested trial was completed.',
    }),
  ),
  suggestionCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The number of suggestions requested.',
    }),
  ),
}).annotate({ description: 'The request message for the SuggestTrial service method.' })

export type GoogleCloudMlV1SuggestTrialsRequest = Schema.Schema.Type<
  typeof GoogleCloudMlV1SuggestTrialsRequestSchema
>

export const GoogleCloudMlV1SuggestTrialsResponseSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which operation processing completed.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the operation was started.' }),
  ),
  studyState: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE', 'COMPLETED']).annotate({
      description: 'The state of the study.',
    }),
  ),
  trials: Schema.optionalKey(
    Schema.Array(GoogleCloudMlV1TrialSchema).annotate({ description: 'A list of trials.' }),
  ),
}).annotate({
  description:
    'This message will be placed in the response field of a completed google.longrunning.Operation associated with a SuggestTrials request.',
})

export type GoogleCloudMlV1SuggestTrialsResponse = Schema.Schema.Type<
  typeof GoogleCloudMlV1SuggestTrialsResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type GoogleIamV1AuditLogConfig = Schema.Schema.Type<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type GoogleIamV1AuditConfig = Schema.Schema.Type<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type GoogleTypeExpr = Schema.Schema.Type<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    GoogleTypeExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = Schema.Schema.Type<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(GoogleIamV1BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type GoogleIamV1Policy = Schema.Schema.Type<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    GoogleIamV1PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = Schema.Schema.Type<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1VersionSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV1NameAddMeasurementHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1AddTrialMeasurementRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1TrialSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1CancelJobRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1NameCheckEarlyStoppingStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1CheckTrialEarlyStoppingStateRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1NameCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1CompleteTrialRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1TrialSchema),
})

export const postV1NameExplainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1ExplainRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})

export const getV1NameGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1GetConfigResponseSchema),
})

export const postV1NamePredictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1PredictRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})

export const postV1NameSetDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1SetDefaultVersionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1VersionSchema),
})

export const postV1NameStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1StopTrialRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1TrialSchema),
})

export const getV1ParentJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1ListJobsResponseSchema),
})

export const postV1ParentJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1JobSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1JobSchema),
})

export const getV1ParentLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1ListLocationsResponseSchema),
})

export const getV1ParentModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1ListModelsResponseSchema),
})

export const postV1ParentModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1ModelSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1ModelSchema),
})

export const getV1ParentStudiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1ListStudiesResponseSchema),
})

export const postV1ParentStudiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      studyId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1StudySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1StudySchema),
})

export const getV1ParentTrialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1ListTrialsResponseSchema),
})

export const postV1ParentTrialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1TrialSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1TrialSchema),
})

export const postV1ParentTrialsListOptimalTrialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1ListOptimalTrialsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1ListOptimalTrialsResponseSchema),
})

export const postV1ParentTrialsSuggestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1SuggestTrialsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudMlV1ListVersionsResponseSchema),
})

export const postV1ParentVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudMlV1VersionSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'options.requestedPolicyVersion': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema),
})

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleApiHttpBodySchema = z
  .object({
    contentType: z
      .string()
      .meta({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'The HTTP request/response body as raw binary.' })
      .exactOptional(),
    extensions: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  })

export type GoogleApiHttpBody = z.infer<typeof GoogleApiHttpBodySchema>

export const GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema =
  z.object({
    useElapsedTime: z
      .boolean()
      .meta({
        description:
          'If true, measurement.elapsed_time is used as the x-axis of each Trials Decay Curve. Otherwise, Measurement.steps will be used as the x-axis.',
      })
      .exactOptional(),
  })

export type GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfig = z.infer<
  typeof GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema
>

export const GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema = z
  .object({
    useElapsedTime: z
      .boolean()
      .meta({
        description:
          "If true, the median automated stopping rule applies to measurement.use_elapsed_time, which means the elapsed_time field of the current trial's latest measurement is used to compute the median objective value for each completed trial.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The median automated stopping rule stops a pending trial if the trial's best objective_value is strictly below the median 'performance' of all completed trials reported up to the trial's last measurement. Currently, 'performance' refers to the running average of the objective values reported by the trial in each measurement.",
  })

export type GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfig = z.infer<
  typeof GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema
>

export const GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema = z
  .object({
    objectiveValue: z
      .number()
      .meta({ description: 'The objective value at this training step.' })
      .exactOptional(),
    trainingStep: z
      .string()
      .meta({ description: 'The global training step for this metric.' })
      .exactOptional(),
  })
  .meta({ description: 'An observed value of a metric.' })

export type GoogleCloudMlV1HyperparameterOutputHyperparameterMetric = z.infer<
  typeof GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema
>

export const GoogleCloudMlV1MeasurementMetricSchema = z
  .object({
    metric: z.string().meta({ description: 'Required. Metric name.' }).exactOptional(),
    value: z.number().meta({ description: 'Required. The value for this metric.' }).exactOptional(),
  })
  .meta({ description: 'A message representing a metric in the measurement.' })

export type GoogleCloudMlV1MeasurementMetric = z.infer<
  typeof GoogleCloudMlV1MeasurementMetricSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema = z.object({
  values: z
    .array(z.string())
    .meta({
      description: 'Must be specified if type is `CATEGORICAL`. The list of possible categories.',
    })
    .exactOptional(),
})

export type GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpec = z.infer<
  typeof GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema = z.object({
  values: z
    .array(z.number())
    .meta({
      description:
        'Must be specified if type is `DISCRETE`. A list of feasible points. The list should be in strictly increasing order. For instance, this parameter might have possible settings of 1.5, 2.5, and 4.0. This list should not contain more than 1,000 values.',
    })
    .exactOptional(),
})

export type GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpec = z.infer<
  typeof GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema = z.object({
  maxValue: z
    .number()
    .meta({ description: 'Must be specified if type is `DOUBLE`. Maximum value of the parameter.' })
    .exactOptional(),
  minValue: z
    .number()
    .meta({ description: 'Must be specified if type is `DOUBLE`. Minimum value of the parameter.' })
    .exactOptional(),
})

export type GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpec = z.infer<
  typeof GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema = z.object({
  maxValue: z
    .string()
    .meta({
      description: 'Must be specified if type is `INTEGER`. Maximum value of the parameter.',
    })
    .exactOptional(),
  minValue: z
    .string()
    .meta({
      description: 'Must be specified if type is `INTEGER`. Minimum value of the parameter.',
    })
    .exactOptional(),
})

export type GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpec = z.infer<
  typeof GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({
        description:
          "Matches values of the parent parameter with type 'CATEGORICAL'. All values must exist in `categorical_value_spec` of parent parameter.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the spec to match categorical values from parent parameter.' })

export type GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpec = z.infer<
  typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema = z
  .object({
    values: z
      .array(z.number())
      .meta({
        description:
          "Matches values of the parent parameter with type 'DISCRETE'. All values must exist in `discrete_value_spec` of parent parameter.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the spec to match discrete values from parent parameter.' })

export type GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpec = z.infer<
  typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({
        description:
          "Matches values of the parent parameter with type 'INTEGER'. All values must lie in `integer_value_spec` of parent parameter.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the spec to match integer values from parent parameter.' })

export type GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpec = z.infer<
  typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema
>

export const GoogleCloudMlV1StudyConfigMetricSpecSchema = z
  .object({
    goal: z
      .enum(['GOAL_TYPE_UNSPECIFIED', 'MAXIMIZE', 'MINIMIZE'])
      .meta({ description: 'Required. The optimization goal of the metric.' })
      .exactOptional(),
    metric: z.string().meta({ description: 'Required. The name of the metric.' }).exactOptional(),
  })
  .meta({ description: 'Represents a metric to optimize.' })

export type GoogleCloudMlV1StudyConfigMetricSpec = z.infer<
  typeof GoogleCloudMlV1StudyConfigMetricSpecSchema
>

type GoogleCloudMlV1StudyConfigParameterSpecType = {
  categoricalValueSpec?: z.infer<
    typeof GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema
  >
  childParameterSpecs?: GoogleCloudMlV1StudyConfigParameterSpecType[]
  discreteValueSpec?: z.infer<typeof GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema>
  doubleValueSpec?: z.infer<typeof GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema>
  integerValueSpec?: z.infer<typeof GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema>
  parameter?: string
  parentCategoricalValues?: z.infer<
    typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema
  >
  parentDiscreteValues?: z.infer<
    typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema
  >
  parentIntValues?: z.infer<
    typeof GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema
  >
  scaleType?:
    | 'SCALE_TYPE_UNSPECIFIED'
    | 'UNIT_LINEAR_SCALE'
    | 'UNIT_LOG_SCALE'
    | 'UNIT_REVERSE_LOG_SCALE'
  type?: 'PARAMETER_TYPE_UNSPECIFIED' | 'DOUBLE' | 'INTEGER' | 'CATEGORICAL' | 'DISCRETE'
}

export const GoogleCloudMlV1StudyConfigParameterSpecSchema: z.ZodType<GoogleCloudMlV1StudyConfigParameterSpecType> =
  z
    .object({
      categoricalValueSpec: GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema.meta({
        description: "The value spec for a 'CATEGORICAL' parameter.",
      }).exactOptional(),
      childParameterSpecs: z
        .array(z.lazy(() => GoogleCloudMlV1StudyConfigParameterSpecSchema))
        .meta({
          description:
            "A child node is active if the parameter's value matches the child node's matching_parent_values. If two items in child_parameter_specs have the same name, they must have disjoint matching_parent_values.",
        })
        .exactOptional(),
      discreteValueSpec: GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema.meta({
        description: "The value spec for a 'DISCRETE' parameter.",
      }).exactOptional(),
      doubleValueSpec: GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema.meta({
        description: "The value spec for a 'DOUBLE' parameter.",
      }).exactOptional(),
      integerValueSpec: GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema.meta({
        description: "The value spec for an 'INTEGER' parameter.",
      }).exactOptional(),
      parameter: z
        .string()
        .meta({
          description: 'Required. The parameter name must be unique amongst all ParameterSpecs.',
        })
        .exactOptional(),
      parentCategoricalValues:
        GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema.exactOptional(),
      parentDiscreteValues:
        GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema.exactOptional(),
      parentIntValues:
        GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema.exactOptional(),
      scaleType: z
        .enum([
          'SCALE_TYPE_UNSPECIFIED',
          'UNIT_LINEAR_SCALE',
          'UNIT_LOG_SCALE',
          'UNIT_REVERSE_LOG_SCALE',
        ])
        .meta({
          description:
            'How the parameter should be scaled. Leave unset for categorical parameters.',
        })
        .exactOptional(),
      type: z
        .enum(['PARAMETER_TYPE_UNSPECIFIED', 'DOUBLE', 'INTEGER', 'CATEGORICAL', 'DISCRETE'])
        .meta({ description: 'Required. The type of the parameter.' })
        .exactOptional(),
    })
    .meta({ description: 'Represents a single parameter to optimize.' })

export type GoogleCloudMlV1StudyConfigParameterSpec = z.infer<
  typeof GoogleCloudMlV1StudyConfigParameterSpecSchema
>

export const GoogleCloudMlV1TrialParameterSchema = z
  .object({
    floatValue: z
      .number()
      .meta({ description: 'Must be set if ParameterType is DOUBLE or DISCRETE.' })
      .exactOptional(),
    intValue: z
      .string()
      .meta({ description: 'Must be set if ParameterType is INTEGER' })
      .exactOptional(),
    parameter: z.string().meta({ description: 'The name of the parameter.' }).exactOptional(),
    stringValue: z
      .string()
      .meta({ description: 'Must be set if ParameterTypeis CATEGORICAL' })
      .exactOptional(),
  })
  .meta({
    description:
      'A message representing a parameter to be tuned. Contains the name of the parameter and the suggested value to use for this trial.',
  })

export type GoogleCloudMlV1TrialParameter = z.infer<typeof GoogleCloudMlV1TrialParameterSchema>

export const GoogleCloudMlV1AcceleratorConfigSchema = z
  .object({
    count: z
      .string()
      .meta({
        description: 'The number of accelerators to attach to each machine running the job.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of accelerator to use.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a hardware accelerator request config. Note that the AcceleratorConfig can be used in both Jobs and Versions. Learn more about [accelerators for training](/ml-engine/docs/using-gpus) and [accelerators for online prediction](/ml-engine/docs/machine-types-online-prediction#gpus).',
  })

export type GoogleCloudMlV1AcceleratorConfig = z.infer<
  typeof GoogleCloudMlV1AcceleratorConfigSchema
>

export const GoogleCloudMlV1MeasurementSchema = z
  .object({
    elapsedTime: z
      .string()
      .meta({
        description:
          'Output only. Time that the trial has been running at the point of this measurement.',
      })
      .exactOptional(),
    metrics: z
      .array(GoogleCloudMlV1MeasurementMetricSchema)
      .meta({
        description: 'Provides a list of metrics that act as inputs into the objective function.',
      })
      .exactOptional(),
    stepCount: z
      .string()
      .meta({
        description:
          'The number of steps a machine learning model has been trained for. Must be non-negative.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A message representing a measurement.' })

export type GoogleCloudMlV1Measurement = z.infer<typeof GoogleCloudMlV1MeasurementSchema>

export const GoogleCloudMlV1AddTrialMeasurementRequestSchema = z
  .object({
    measurement: GoogleCloudMlV1MeasurementSchema.meta({
      description: 'Required. The measurement to be added to a trial.',
    }).exactOptional(),
  })
  .meta({ description: 'The request message for the AddTrialMeasurement service method.' })

export type GoogleCloudMlV1AddTrialMeasurementRequest = z.infer<
  typeof GoogleCloudMlV1AddTrialMeasurementRequestSchema
>

export const GoogleCloudMlV1MetricSpecSchema = z
  .object({
    name: z
      .enum(['METRIC_NAME_UNSPECIFIED', 'CPU_USAGE', 'GPU_DUTY_CYCLE'])
      .meta({ description: 'metric name.' })
      .exactOptional(),
    target: z
      .int32()
      .meta({
        description:
          'Target specifies the target value for the given metric; once real metric deviates from the threshold by a certain percentage, the node count changes.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'MetricSpec contains the specifications to use to calculate the desired nodes count when autoscaling is enabled.',
  })

export type GoogleCloudMlV1MetricSpec = z.infer<typeof GoogleCloudMlV1MetricSpecSchema>

export const GoogleCloudMlV1AutoScalingSchema = z
  .object({
    maxNodes: z
      .int32()
      .meta({
        description:
          'The maximum number of nodes to scale this model under load. The actual value will depend on resource quota and availability.',
      })
      .exactOptional(),
    metrics: z
      .array(GoogleCloudMlV1MetricSpecSchema)
      .meta({
        description:
          'MetricSpec contains the specifications to use to calculate the desired nodes count.',
      })
      .exactOptional(),
    minNodes: z
      .int32()
      .meta({
        description:
          "Optional. The minimum number of nodes to allocate for this model. These nodes are always up, starting from the time the model is deployed. Therefore, the cost of operating this model will be at least `rate` * `min_nodes` * number of hours since last billing cycle, where `rate` is the cost per node-hour as documented in the [pricing guide](/ml-engine/docs/pricing), even if no predictions are performed. There is additional cost for each prediction performed. Unlike manual scaling, if the load gets too heavy for the nodes that are up, the service will automatically add nodes to handle the increased load as well as scale back as traffic drops, always maintaining at least `min_nodes`. You will be charged for the time in which additional nodes are used. If `min_nodes` is not specified and AutoScaling is used with a [legacy (MLS1) machine type](/ml-engine/docs/machine-types-online-prediction), `min_nodes` defaults to 0, in which case, when traffic to a model stops (and after a cool-down period), nodes will be shut down and no charges will be incurred until traffic to the model resumes. If `min_nodes` is not specified and AutoScaling is used with a [Compute Engine (N1) machine type](/ml-engine/docs/machine-types-online-prediction), `min_nodes` defaults to 1. `min_nodes` must be at least 1 for use with a Compute Engine machine type. You can set `min_nodes` when creating the model version, and you can also update `min_nodes` for an existing version: update_body.json: { 'autoScaling': { 'minNodes': 5 } } HTTP request: PATCH https://ml.googleapis.com/v1/{name=projects/*/models/*/versions/*}?update_mask=autoScaling.minNodes -d @./update_body.json ",
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for automatically scaling a model.' })

export type GoogleCloudMlV1AutoScaling = z.infer<typeof GoogleCloudMlV1AutoScalingSchema>

export const GoogleCloudMlV1AutomatedStoppingConfigSchema = z
  .object({
    decayCurveStoppingConfig:
      GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema.exactOptional(),
    medianAutomatedStoppingConfig:
      GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema.exactOptional(),
  })
  .meta({
    description:
      'Configuration for Automated Early Stopping of Trials. If no implementation_config is set, automated early stopping will not be run.',
  })

export type GoogleCloudMlV1AutomatedStoppingConfig = z.infer<
  typeof GoogleCloudMlV1AutomatedStoppingConfigSchema
>

export const GoogleCloudMlV1BuiltInAlgorithmOutputSchema = z
  .object({
    framework: z
      .string()
      .meta({ description: 'Framework on which the built-in algorithm was trained.' })
      .exactOptional(),
    modelPath: z
      .string()
      .meta({
        description:
          "The Cloud Storage path to the `model/` directory where the training job saves the trained model. Only set for successful jobs that don't use hyperparameter tuning.",
      })
      .exactOptional(),
    pythonVersion: z
      .string()
      .meta({ description: 'Python version on which the built-in algorithm was trained.' })
      .exactOptional(),
    runtimeVersion: z
      .string()
      .meta({
        description: 'AI Platform runtime version on which the built-in algorithm was trained.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents output related to a built-in algorithm Job.' })

export type GoogleCloudMlV1BuiltInAlgorithmOutput = z.infer<
  typeof GoogleCloudMlV1BuiltInAlgorithmOutputSchema
>

export const GoogleCloudMlV1CancelJobRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the CancelJob method.' })

export type GoogleCloudMlV1CancelJobRequest = z.infer<typeof GoogleCloudMlV1CancelJobRequestSchema>

export const GoogleCloudMlV1CapabilitySchema = z.object({
  availableAccelerators: z
    .array(
      z.enum([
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
    )
    .meta({ description: 'Available accelerators for the capability.' })
    .exactOptional(),
  type: z
    .enum(['TYPE_UNSPECIFIED', 'TRAINING', 'BATCH_PREDICTION', 'ONLINE_PREDICTION'])
    .exactOptional(),
})

export type GoogleCloudMlV1Capability = z.infer<typeof GoogleCloudMlV1CapabilitySchema>

export const GoogleCloudMlV1CheckTrialEarlyStoppingStateMetatdataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time at which the operation was submitted.' })
      .exactOptional(),
    study: z
      .string()
      .meta({ description: 'The name of the study that the trial belongs to.' })
      .exactOptional(),
    trial: z.string().meta({ description: 'The trial name.' }).exactOptional(),
  })
  .meta({
    description:
      'This message will be placed in the metadata field of a google.longrunning.Operation associated with a CheckTrialEarlyStoppingState request.',
  })

export type GoogleCloudMlV1CheckTrialEarlyStoppingStateMetatdata = z.infer<
  typeof GoogleCloudMlV1CheckTrialEarlyStoppingStateMetatdataSchema
>

export const GoogleCloudMlV1CheckTrialEarlyStoppingStateRequestSchema = z
  .object({})
  .meta({ description: 'The request message for the CheckTrialEarlyStoppingState service method.' })

export type GoogleCloudMlV1CheckTrialEarlyStoppingStateRequest = z.infer<
  typeof GoogleCloudMlV1CheckTrialEarlyStoppingStateRequestSchema
>

export const GoogleCloudMlV1CheckTrialEarlyStoppingStateResponseSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'The time at which operation processing completed.' })
      .exactOptional(),
    shouldStop: z.boolean().meta({ description: 'True if the Trial should stop.' }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which the operation was started.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The message will be placed in the response field of a completed google.longrunning.Operation associated with a CheckTrialEarlyStoppingState request.',
  })

export type GoogleCloudMlV1CheckTrialEarlyStoppingStateResponse = z.infer<
  typeof GoogleCloudMlV1CheckTrialEarlyStoppingStateResponseSchema
>

export const GoogleCloudMlV1CompleteTrialRequestSchema = z
  .object({
    finalMeasurement: GoogleCloudMlV1MeasurementSchema.meta({
      description:
        "Optional. If provided, it will be used as the completed trial's final_measurement; Otherwise, the service will auto-select a previously reported measurement as the final-measurement",
    }).exactOptional(),
    infeasibleReason: z
      .string()
      .meta({
        description:
          'Optional. A human readable reason why the trial was infeasible. This should only be provided if `trial_infeasible` is true.',
      })
      .exactOptional(),
    trialInfeasible: z
      .boolean()
      .meta({
        description:
          'Optional. True if the trial cannot be run with the given Parameter, and final_measurement will be ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for the CompleteTrial service method.' })

export type GoogleCloudMlV1CompleteTrialRequest = z.infer<
  typeof GoogleCloudMlV1CompleteTrialRequestSchema
>

export const GoogleCloudMlV1ConfigSchema = z.object({
  tpuServiceAccount: z
    .string()
    .meta({ description: 'The service account Cloud ML uses to run on TPU node.' })
    .exactOptional(),
})

export type GoogleCloudMlV1Config = z.infer<typeof GoogleCloudMlV1ConfigSchema>

export const GoogleCloudMlV1ContainerPortSchema = z
  .object({
    containerPort: z
      .int32()
      .meta({
        description:
          'Number of the port to expose on the container. This must be a valid port number: 0 < PORT_NUMBER < 65536.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a network port in a single container. This message is a subset of the [Kubernetes ContainerPort v1 core specification](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#containerport-v1-core).',
  })

export type GoogleCloudMlV1ContainerPort = z.infer<typeof GoogleCloudMlV1ContainerPortSchema>

export const GoogleCloudMlV1EnvVarSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Name of the environment variable. Must be a [valid C identifier](https://github.com/kubernetes/kubernetes/blob/v1.18.8/staging/src/k8s.io/apimachinery/pkg/util/validation/validation.go#L258) and must not begin with the prefix `AIP_`.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Value of the environment variable. Defaults to an empty string. In this field, you can reference [environment variables set by AI Platform Prediction](/ai-platform/prediction/docs/custom-container-requirements#aip-variables) and environment variables set earlier in the same env field as where this message occurs. You cannot reference environment variables set in the Docker image. In order for environment variables to be expanded, reference them by using the following syntax: $(VARIABLE_NAME) Note that this differs from Bash variable expansion, which does not use parentheses. If a variable cannot be resolved, the reference in the input string is used unchanged. To avoid variable expansion, you can escape this syntax with `$$`; for example: $$(VARIABLE_NAME)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an environment variable to be made available in a container. This message is a subset of the [Kubernetes EnvVar v1 core specification](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#envvar-v1-core).',
  })

export type GoogleCloudMlV1EnvVar = z.infer<typeof GoogleCloudMlV1EnvVarSchema>

export const GoogleCloudMlV1ContainerSpecSchema = z
  .object({
    args: z
      .array(z.string())
      .meta({
        description:
          "Immutable. Specifies arguments for the command that runs when the container starts. This overrides the container's [`CMD`](https://docs.docker.com/engine/reference/builder/#cmd). Specify this field as an array of executable and arguments, similar to a Docker `CMD`'s \"default parameters\" form. If you don't specify this field but do specify the command field, then the command from the `command` field runs without any additional arguments. See the [Kubernetes documentation about how the `command` and `args` fields interact with a container's `ENTRYPOINT` and `CMD`](https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#notes). If you don't specify this field and don't specify the `commmand` field, then the container's [`ENTRYPOINT`](https://docs.docker.com/engine/reference/builder/#cmd) and `CMD` determine what runs based on their default behavior. See the [Docker documentation about how `CMD` and `ENTRYPOINT` interact](https://docs.docker.com/engine/reference/builder/#understand-how-cmd-and-entrypoint-interact). In this field, you can reference [environment variables set by AI Platform Prediction](/ai-platform/prediction/docs/custom-container-requirements#aip-variables) and environment variables set in the env field. You cannot reference environment variables set in the Docker image. In order for environment variables to be expanded, reference them by using the following syntax: $( VARIABLE_NAME) Note that this differs from Bash variable expansion, which does not use parentheses. If a variable cannot be resolved, the reference in the input string is used unchanged. To avoid variable expansion, you can escape this syntax with `$$`; for example: $$(VARIABLE_NAME) This field corresponds to the `args` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).",
      })
      .exactOptional(),
    command: z
      .array(z.string())
      .meta({
        description:
          "Immutable. Specifies the command that runs when the container starts. This overrides the container's [`ENTRYPOINT`](https://docs.docker.com/engine/reference/builder/#entrypoint). Specify this field as an array of executable and arguments, similar to a Docker `ENTRYPOINT`'s \"exec\" form, not its \"shell\" form. If you do not specify this field, then the container's `ENTRYPOINT` runs, in conjunction with the args field or the container's [`CMD`](https://docs.docker.com/engine/reference/builder/#cmd), if either exists. If this field is not specified and the container does not have an `ENTRYPOINT`, then refer to the [Docker documentation about how `CMD` and `ENTRYPOINT` interact](https://docs.docker.com/engine/reference/builder/#understand-how-cmd-and-entrypoint-interact). If you specify this field, then you can also specify the `args` field to provide additional arguments for this command. However, if you specify this field, then the container's `CMD` is ignored. See the [Kubernetes documentation about how the `command` and `args` fields interact with a container's `ENTRYPOINT` and `CMD`](https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#notes). In this field, you can reference [environment variables set by AI Platform Prediction](/ai-platform/prediction/docs/custom-container-requirements#aip-variables) and environment variables set in the env field. You cannot reference environment variables set in the Docker image. In order for environment variables to be expanded, reference them by using the following syntax: $( VARIABLE_NAME) Note that this differs from Bash variable expansion, which does not use parentheses. If a variable cannot be resolved, the reference in the input string is used unchanged. To avoid variable expansion, you can escape this syntax with `$$`; for example: $$(VARIABLE_NAME) This field corresponds to the `command` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).",
      })
      .exactOptional(),
    env: z
      .array(GoogleCloudMlV1EnvVarSchema)
      .meta({
        description:
          'Immutable. List of environment variables to set in the container. After the container starts running, code running in the container can read these environment variables. Additionally, the command and args fields can reference these variables. Later entries in this list can also reference earlier entries. For example, the following example sets the variable `VAR_2` to have the value `foo bar`: ```json [ { "name": "VAR_1", "value": "foo" }, { "name": "VAR_2", "value": "$(VAR_1) bar" } ] ``` If you switch the order of the variables in the example, then the expansion does not occur. This field corresponds to the `env` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).',
      })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description:
          "URI of the Docker image to be used as the custom container for serving predictions. This URI must identify [an image in Artifact Registry](/artifact-registry/docs/overview) and begin with the hostname `{REGION}-docker.pkg.dev`, where `{REGION}` is replaced by the region that matches AI Platform Prediction [regional endpoint](/ai-platform/prediction/docs/regional-endpoints) that you are using. For example, if you are using the `us-central1-ml.googleapis.com` endpoint, then this URI must begin with `us-central1-docker.pkg.dev`. To use a custom container, the [AI Platform Google-managed service account](/ai-platform/prediction/docs/custom-service-account#default) must have permission to pull (read) the Docker image at this URI. The AI Platform Google-managed service account has the following format: `service-{PROJECT_NUMBER}@cloud-ml.google.com.iam.gserviceaccount.com` {PROJECT_NUMBER} is replaced by your Google Cloud project number. By default, this service account has necessary permissions to pull an Artifact Registry image in the same Google Cloud project where you are using AI Platform Prediction. In this case, no configuration is necessary. If you want to use an image from a different Google Cloud project, learn how to [grant the Artifact Registry Reader (roles/artifactregistry.reader) role for a repository](/artifact-registry/docs/access-control#grant-repo) to your projet's AI Platform Google-managed service account. To learn about the requirements for the Docker image itself, read [Custom container requirements](/ai-platform/prediction/docs/custom-container-requirements).",
      })
      .exactOptional(),
    ports: z
      .array(GoogleCloudMlV1ContainerPortSchema)
      .meta({
        description:
          'Immutable. List of ports to expose from the container. AI Platform Prediction sends any prediction requests that it receives to the first port on this list. AI Platform Prediction also sends [liveness and health checks](/ai-platform/prediction/docs/custom-container-requirements#health) to this port. If you do not specify this field, it defaults to following value: ```json [ { "containerPort": 8080 } ] ``` AI Platform Prediction does not use ports other than the first one listed. This field corresponds to the `ports` field of the [Kubernetes Containers v1 core API](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification of a custom container for serving predictions. This message is a subset of the [Kubernetes Container v1 core specification](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.18/#container-v1-core).',
  })

export type GoogleCloudMlV1ContainerSpec = z.infer<typeof GoogleCloudMlV1ContainerSpecSchema>

export const GoogleCloudMlV1DiskConfigSchema = z
  .object({
    bootDiskSizeGb: z
      .int32()
      .meta({ description: 'Size in GB of the boot disk (default is 100GB).' })
      .exactOptional(),
    bootDiskType: z
      .string()
      .meta({
        description:
          'Type of the boot disk (default is "pd-ssd"). Valid values: "pd-ssd" (Persistent Disk Solid State Drive) or "pd-standard" (Persistent Disk Hard Disk Drive).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the config of disk options.' })

export type GoogleCloudMlV1DiskConfig = z.infer<typeof GoogleCloudMlV1DiskConfigSchema>

export const GoogleCloudMlV1EncryptionConfigSchema = z
  .object({
    kmsKeyName: z
      .string()
      .meta({
        description:
          'The Cloud KMS resource identifier of the customer-managed encryption key used to protect a resource, such as a training job. It has the following format: `projects/{PROJECT_ID}/locations/{REGION}/keyRings/{KEY_RING_NAME}/cryptoKeys/{KEY_NAME}`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a custom encryption key configuration that can be applied to a resource.',
  })

export type GoogleCloudMlV1EncryptionConfig = z.infer<typeof GoogleCloudMlV1EncryptionConfigSchema>

export const GoogleCloudMlV1ExplainRequestSchema = z
  .object({
    httpBody: GoogleApiHttpBodySchema.meta({
      description: 'Required. The explanation request body.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for explanations to be issued against a trained model.' })

export type GoogleCloudMlV1ExplainRequest = z.infer<typeof GoogleCloudMlV1ExplainRequestSchema>

export const GoogleCloudMlV1IntegratedGradientsAttributionSchema = z
  .object({
    numIntegralSteps: z
      .int32()
      .meta({
        description:
          'Number of steps for approximating the path integral. A good value to start is 50 and gradually increase until the sum to diff property is met within the desired error range.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Attributes credit by computing the Aumann-Shapley value taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1703.01365",
  })

export type GoogleCloudMlV1IntegratedGradientsAttribution = z.infer<
  typeof GoogleCloudMlV1IntegratedGradientsAttributionSchema
>

export const GoogleCloudMlV1SampledShapleyAttributionSchema = z
  .object({
    numPaths: z
      .int32()
      .meta({
        description:
          'The number of feature permutations to consider when approximating the Shapley values.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An attribution method that approximates Shapley values for features that contribute to the label being predicted. A sampling strategy is used to approximate the value rather than considering all subsets of features.',
  })

export type GoogleCloudMlV1SampledShapleyAttribution = z.infer<
  typeof GoogleCloudMlV1SampledShapleyAttributionSchema
>

export const GoogleCloudMlV1XraiAttributionSchema = z
  .object({
    numIntegralSteps: z
      .int32()
      .meta({
        description:
          'Number of steps for approximating the path integral. A good value to start is 50 and gradually increase until the sum to diff property is met within the desired error range.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Attributes credit by computing the XRAI taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1906.02825 Currently only implemented for models with natural image inputs.",
  })

export type GoogleCloudMlV1XraiAttribution = z.infer<typeof GoogleCloudMlV1XraiAttributionSchema>

export const GoogleCloudMlV1ExplanationConfigSchema = z
  .object({
    integratedGradientsAttribution: GoogleCloudMlV1IntegratedGradientsAttributionSchema.meta({
      description:
        "Attributes credit by computing the Aumann-Shapley value taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1703.01365",
    }).exactOptional(),
    sampledShapleyAttribution: GoogleCloudMlV1SampledShapleyAttributionSchema.meta({
      description:
        'An attribution method that approximates Shapley values for features that contribute to the label being predicted. A sampling strategy is used to approximate the value rather than considering all subsets of features.',
    }).exactOptional(),
    xraiAttribution: GoogleCloudMlV1XraiAttributionSchema.meta({
      description:
        "Attributes credit by computing the XRAI taking advantage of the model's fully differentiable structure. Refer to this paper for more details: https://arxiv.org/abs/1906.02825 Currently only implemented for models with natural image inputs.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Message holding configuration options for explaining model predictions. There are three feature attribution methods supported for TensorFlow models: integrated gradients, sampled Shapley, and XRAI. [Learn more about feature attributions.](/ai-platform/prediction/docs/ai-explanations/overview)',
  })

export type GoogleCloudMlV1ExplanationConfig = z.infer<
  typeof GoogleCloudMlV1ExplanationConfigSchema
>

export const GoogleCloudMlV1GetConfigResponseSchema = z
  .object({
    config: GoogleCloudMlV1ConfigSchema.exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description: 'The service account Cloud ML uses to access resources in the project.',
      })
      .exactOptional(),
    serviceAccountProject: z
      .string()
      .meta({ description: 'The project number for `service_account`.' })
      .exactOptional(),
  })
  .meta({ description: 'Returns service account information associated with a project.' })

export type GoogleCloudMlV1GetConfigResponse = z.infer<
  typeof GoogleCloudMlV1GetConfigResponseSchema
>

export const GoogleCloudMlV1HyperparameterOutputSchema = z
  .object({
    allMetrics: z
      .array(GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema)
      .meta({
        description:
          'All recorded object metrics for this trial. This field is not currently populated.',
      })
      .exactOptional(),
    builtInAlgorithmOutput: GoogleCloudMlV1BuiltInAlgorithmOutputSchema.meta({
      description:
        'Details related to built-in algorithms jobs. Only set for trials of built-in algorithms jobs that have succeeded.',
    }).exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. End time for the trial.' })
      .exactOptional(),
    finalMetric: GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema.meta({
      description: 'The final objective metric seen for this trial.',
    }).exactOptional(),
    hyperparameters: z
      .record(z.string(), z.string())
      .meta({ description: 'The hyperparameters given to this trial.' })
      .exactOptional(),
    isTrialStoppedEarly: z
      .boolean()
      .meta({ description: 'True if the trial is stopped early.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. Start time for the trial.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'QUEUED',
        'PREPARING',
        'RUNNING',
        'SUCCEEDED',
        'FAILED',
        'CANCELLING',
        'CANCELLED',
      ])
      .meta({ description: 'Output only. The detailed state of the trial.' })
      .exactOptional(),
    trialId: z.string().meta({ description: 'The trial id for these results.' }).exactOptional(),
    webAccessUris: z
      .record(z.string(), z.string())
      .meta({
        description:
          "URIs for accessing [interactive shells](https://cloud.google.com/ai-platform/training/docs/monitor-debug-interactive-shell) (one URI for each training node). Only available if this trial is part of a hyperparameter tuning job and the job's training_input.enable_web_access is `true`. The keys are names of each node in the training job; for example, `master-replica-0` for the master node, `worker-replica-0` for the first worker, and `ps-replica-0` for the first parameter server. The values are the URIs for each node's interactive shell.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the result of a single hyperparameter tuning trial from a training job. The TrainingOutput object that is returned on successful completion of a training job with hyperparameter tuning includes a list of HyperparameterOutput objects, one for each successful trial.',
  })

export type GoogleCloudMlV1HyperparameterOutput = z.infer<
  typeof GoogleCloudMlV1HyperparameterOutputSchema
>

export const GoogleCloudMlV1ParameterSpecSchema = z
  .object({
    categoricalValues: z
      .array(z.string())
      .meta({ description: 'Required if type is `CATEGORICAL`. The list of possible categories.' })
      .exactOptional(),
    discreteValues: z
      .array(z.number())
      .meta({
        description:
          'Required if type is `DISCRETE`. A list of feasible points. The list should be in strictly increasing order. For instance, this parameter might have possible settings of 1.5, 2.5, and 4.0. This list should not contain more than 1,000 values.',
      })
      .exactOptional(),
    maxValue: z
      .number()
      .meta({
        description:
          'Required if type is `DOUBLE` or `INTEGER`. This field should be unset if type is `CATEGORICAL`. This value should be integers if type is `INTEGER`.',
      })
      .exactOptional(),
    minValue: z
      .number()
      .meta({
        description:
          'Required if type is `DOUBLE` or `INTEGER`. This field should be unset if type is `CATEGORICAL`. This value should be integers if type is INTEGER.',
      })
      .exactOptional(),
    parameterName: z
      .string()
      .meta({
        description:
          'Required. The parameter name must be unique amongst all ParameterConfigs in a HyperparameterSpec message. E.g., "learning_rate".',
      })
      .exactOptional(),
    scaleType: z
      .enum(['NONE', 'UNIT_LINEAR_SCALE', 'UNIT_LOG_SCALE', 'UNIT_REVERSE_LOG_SCALE'])
      .meta({
        description:
          'Optional. How the parameter should be scaled to the hypercube. Leave unset for categorical parameters. Some kind of scaling is strongly recommended for real or integral parameters (e.g., `UNIT_LINEAR_SCALE`).',
      })
      .exactOptional(),
    type: z
      .enum(['PARAMETER_TYPE_UNSPECIFIED', 'DOUBLE', 'INTEGER', 'CATEGORICAL', 'DISCRETE'])
      .meta({ description: 'Required. The type of the parameter.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a single hyperparameter to optimize.' })

export type GoogleCloudMlV1ParameterSpec = z.infer<typeof GoogleCloudMlV1ParameterSpecSchema>

export const GoogleCloudMlV1HyperparameterSpecSchema = z
  .object({
    algorithm: z
      .enum(['ALGORITHM_UNSPECIFIED', 'GRID_SEARCH', 'RANDOM_SEARCH'])
      .meta({
        description:
          'Optional. The search algorithm specified for the hyperparameter tuning job. Uses the default AI Platform hyperparameter tuning algorithm if unspecified.',
      })
      .exactOptional(),
    enableTrialEarlyStopping: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates if the hyperparameter tuning job enables auto trial early stopping.',
      })
      .exactOptional(),
    goal: z
      .enum(['GOAL_TYPE_UNSPECIFIED', 'MAXIMIZE', 'MINIMIZE'])
      .meta({
        description:
          'Required. The type of goal to use for tuning. Available types are `MAXIMIZE` and `MINIMIZE`. Defaults to `MAXIMIZE`.',
      })
      .exactOptional(),
    hyperparameterMetricTag: z
      .string()
      .meta({
        description:
          'Optional. The TensorFlow summary tag name to use for optimizing trials. For current versions of TensorFlow, this tag name should exactly match what is shown in TensorBoard, including all scopes. For versions of TensorFlow prior to 0.12, this should be only the tag passed to tf.Summary. By default, "training/hptuning/metric" will be used.',
      })
      .exactOptional(),
    maxFailedTrials: z
      .int32()
      .meta({
        description:
          'Optional. The number of failed trials that need to be seen before failing the hyperparameter tuning job. You can specify this field to override the default failing criteria for AI Platform hyperparameter tuning jobs. Defaults to zero, which means the service decides when a hyperparameter job should fail.',
      })
      .exactOptional(),
    maxParallelTrials: z
      .int32()
      .meta({
        description:
          'Optional. The number of training trials to run concurrently. You can reduce the time it takes to perform hyperparameter tuning by adding trials in parallel. However, each trail only benefits from the information gained in completed trials. That means that a trial does not get access to the results of trials running at the same time, which could reduce the quality of the overall optimization. Each trial will use the same scale tier and machine types. Defaults to one.',
      })
      .exactOptional(),
    maxTrials: z
      .int32()
      .meta({
        description:
          'Optional. How many training trials should be attempted to optimize the specified hyperparameters. Defaults to one.',
      })
      .exactOptional(),
    params: z
      .array(GoogleCloudMlV1ParameterSpecSchema)
      .meta({ description: 'Required. The set of parameters to tune.' })
      .exactOptional(),
    resumePreviousJobId: z
      .string()
      .meta({
        description:
          'Optional. The prior hyperparameter tuning job id that users hope to continue with. The job id will be used to find the corresponding vizier study guid and resume the study.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a set of hyperparameters to optimize.' })

export type GoogleCloudMlV1HyperparameterSpec = z.infer<
  typeof GoogleCloudMlV1HyperparameterSpecSchema
>

export const GoogleCloudMlV1PredictionInputSchema = z
  .object({
    batchSize: z
      .string()
      .meta({
        description:
          'Optional. Number of records per batch, defaults to 64. The service will buffer batch_size number of records in memory before invoking one Tensorflow prediction call internally. So take the record size and memory available into consideration when setting this parameter.',
      })
      .exactOptional(),
    dataFormat: z
      .enum(['DATA_FORMAT_UNSPECIFIED', 'JSON', 'TEXT', 'TF_RECORD', 'TF_RECORD_GZIP', 'CSV'])
      .meta({ description: 'Required. The format of the input data files.' })
      .exactOptional(),
    inputPaths: z
      .array(z.string())
      .meta({
        description:
          'Required. The Cloud Storage location of the input data files. May contain wildcards.',
      })
      .exactOptional(),
    maxWorkerCount: z
      .string()
      .meta({
        description:
          'Optional. The maximum number of workers to be used for parallel processing. Defaults to 10 if not specified.',
      })
      .exactOptional(),
    modelName: z
      .string()
      .meta({
        description:
          'Use this field if you want to use the default version for the specified model. The string must use the following format: `"projects/YOUR_PROJECT/models/YOUR_MODEL"`',
      })
      .exactOptional(),
    outputDataFormat: z
      .enum(['DATA_FORMAT_UNSPECIFIED', 'JSON', 'TEXT', 'TF_RECORD', 'TF_RECORD_GZIP', 'CSV'])
      .meta({ description: 'Optional. Format of the output data files, defaults to JSON.' })
      .exactOptional(),
    outputPath: z
      .string()
      .meta({ description: 'Required. The output Google Cloud Storage location.' })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'Required. The Google Compute Engine region to run the prediction job in. See the available regions for AI Platform services.',
      })
      .exactOptional(),
    runtimeVersion: z
      .string()
      .meta({
        description:
          'Optional. The AI Platform runtime version to use for this batch prediction. If not set, AI Platform will pick the runtime version used during the CreateVersion request for this model version, or choose the latest stable version when model version information is not available such as when the model is specified by uri.',
      })
      .exactOptional(),
    signatureName: z
      .string()
      .meta({
        description:
          'Optional. The name of the signature defined in the SavedModel to use for this job. Please refer to [SavedModel](https://tensorflow.github.io/serving/serving_basic.html) for information about how to use signatures. Defaults to [DEFAULT_SERVING_SIGNATURE_DEF_KEY](https://www.tensorflow.org/api_docs/python/tf/saved_model/signature_constants) , which is "serving_default".',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Use this field if you want to specify a Google Cloud Storage path for the model to use.',
      })
      .exactOptional(),
    versionName: z
      .string()
      .meta({
        description:
          'Use this field if you want to specify a version of the model to use. The string is formatted the same way as `model_version`, with the addition of the version information: `"projects/YOUR_PROJECT/models/YOUR_MODEL/versions/YOUR_VERSION"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents input parameters for a prediction job.' })

export type GoogleCloudMlV1PredictionInput = z.infer<typeof GoogleCloudMlV1PredictionInputSchema>

export const GoogleCloudMlV1PredictionOutputSchema = z
  .object({
    errorCount: z
      .string()
      .meta({ description: 'The number of data instances which resulted in errors.' })
      .exactOptional(),
    nodeHours: z
      .number()
      .meta({ description: 'Node hours used by the batch prediction job.' })
      .exactOptional(),
    outputPath: z
      .string()
      .meta({
        description: 'The output Google Cloud Storage location provided at the job creation time.',
      })
      .exactOptional(),
    predictionCount: z
      .string()
      .meta({ description: 'The number of generated predictions.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents results of a prediction job.' })

export type GoogleCloudMlV1PredictionOutput = z.infer<typeof GoogleCloudMlV1PredictionOutputSchema>

export const GoogleCloudMlV1ReplicaConfigSchema = z
  .object({
    acceleratorConfig: GoogleCloudMlV1AcceleratorConfigSchema.meta({
      description:
        'Represents the type and number of accelerators used by the replica. [Learn about restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu)',
    }).exactOptional(),
    containerArgs: z
      .array(z.string())
      .meta({
        description:
          'Arguments to the entrypoint command. The following rules apply for container_command and container_args: - If you do not supply command or args: The defaults defined in the Docker image are used. - If you supply a command but no args: The default EntryPoint and the default Cmd defined in the Docker image are ignored. Your command is run without any arguments. - If you supply only args: The default Entrypoint defined in the Docker image is run with the args that you supplied. - If you supply a command and args: The default Entrypoint and the default Cmd defined in the Docker image are ignored. Your command is run with your args. It cannot be set if custom container image is not provided. Note that this field and [TrainingInput.args] are mutually exclusive, i.e., both cannot be set at the same time.',
      })
      .exactOptional(),
    containerCommand: z
      .array(z.string())
      .meta({
        description:
          "The command with which the replica's custom container is run. If provided, it will override default ENTRYPOINT of the docker image. If not provided, the docker image's ENTRYPOINT is used. It cannot be set if custom container image is not provided. Note that this field and [TrainingInput.args] are mutually exclusive, i.e., both cannot be set at the same time.",
      })
      .exactOptional(),
    diskConfig: GoogleCloudMlV1DiskConfigSchema.meta({
      description: 'Represents the configuration of disk options.',
    }).exactOptional(),
    imageUri: z
      .string()
      .meta({
        description:
          'The Docker image to run on the replica. This image must be in Container Registry. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
      })
      .exactOptional(),
    tpuTfVersion: z
      .string()
      .meta({
        description:
          'The AI Platform runtime version that includes a TensorFlow version matching the one used in the custom container. This field is required if the replica is a TPU worker that uses a custom container. Otherwise, do not specify this field. This must be a [runtime version that currently supports training with TPUs](/ml-engine/docs/tensorflow/runtime-version-list#tpu-support). Note that the version of TensorFlow included in a runtime version may differ from the numbering of the runtime version itself, because it may have a different [patch version](https://www.tensorflow.org/guide/version_compat#semantic_versioning_20). In this field, you must specify the runtime version (TensorFlow minor version). For example, if your custom container runs TensorFlow `1.x.y`, specify `1.x`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the configuration for a replica in a cluster.' })

export type GoogleCloudMlV1ReplicaConfig = z.infer<typeof GoogleCloudMlV1ReplicaConfigSchema>

export const GoogleCloudMlV1SchedulingSchema = z
  .object({
    maxRunningTime: z
      .string()
      .meta({
        description:
          'Optional. The maximum job running time, expressed in seconds. The field can contain up to nine fractional digits, terminated by `s`. If not specified, this field defaults to `604800s` (seven days). If the training job is still running after this duration, AI Platform Training cancels it. The duration is measured from when the job enters the `RUNNING` state; therefore it does not overlap with the duration limited by Scheduling.max_wait_time. For example, if you want to ensure your job runs for no more than 2 hours, set this field to `7200s` (2 hours * 60 minutes / hour * 60 seconds / minute). If you submit your training job using the `gcloud` tool, you can [specify this field in a `config.yaml` file](/ai-platform/training/docs/training-jobs#formatting_your_configuration_parameters). For example: ```yaml trainingInput: scheduling: maxRunningTime: 7200s ```',
      })
      .exactOptional(),
    maxWaitTime: z
      .string()
      .meta({
        description:
          "Optional. The maximum job wait time, expressed in seconds. The field can contain up to nine fractional digits, terminated by `s`. If not specified, there is no limit to the wait time. The minimum for this field is `1800s` (30 minutes). If the training job has not entered the `RUNNING` state after this duration, AI Platform Training cancels it. After the job begins running, it can no longer be cancelled due to the maximum wait time. Therefore the duration limited by this field does not overlap with the duration limited by Scheduling.max_running_time. For example, if the job temporarily stops running and retries due to a [VM restart](/ai-platform/training/docs/overview#restarts), this cannot lead to a maximum wait time cancellation. However, independently of this constraint, AI Platform Training might stop a job if there are too many retries due to exhausted resources in a region. The following example describes how you might use this field: To cancel your job if it doesn't start running within 1 hour, set this field to `3600s` (1 hour * 60 minutes / hour * 60 seconds / minute). If the job is still in the `QUEUED` or `PREPARING` state after an hour of waiting, AI Platform Training cancels the job. If you submit your training job using the `gcloud` tool, you can [specify this field in a `config.yaml` file](/ai-platform/training/docs/training-jobs#formatting_your_configuration_parameters). For example: ```yaml trainingInput: scheduling: maxWaitTime: 3600s ```",
      })
      .exactOptional(),
    priority: z
      .int32()
      .meta({
        description:
          'Optional. Job scheduling will be based on this priority, which in the range [0, 1000]. The bigger the number, the higher the priority. Default to 0 if not set. If there are multiple jobs requesting same type of accelerators, the high priority job will be scheduled prior to ones with low priority.',
      })
      .exactOptional(),
  })
  .meta({ description: 'All parameters related to scheduling of training jobs.' })

export type GoogleCloudMlV1Scheduling = z.infer<typeof GoogleCloudMlV1SchedulingSchema>

export const GoogleCloudMlV1TrainingInputSchema = z
  .object({
    args: z
      .array(z.string())
      .meta({
        description:
          "Optional. Command-line arguments passed to the training application when it starts. If your job uses a custom container, then the arguments are passed to the container's `ENTRYPOINT` command.",
      })
      .exactOptional(),
    enableWebAccess: z
      .boolean()
      .meta({
        description:
          'Optional. Whether you want AI Platform Training to enable [interactive shell access](https://cloud.google.com/ai-platform/training/docs/monitor-debug-interactive-shell) to training containers. If set to `true`, you can access interactive shells at the URIs given by TrainingOutput.web_access_uris or HyperparameterOutput.web_access_uris (within TrainingOutput.trials).',
      })
      .exactOptional(),
    encryptionConfig: GoogleCloudMlV1EncryptionConfigSchema.meta({
      description:
        "Optional. Options for using customer-managed encryption keys (CMEK) to protect resources created by a training job, instead of using Google's default encryption. If this is set, then all resources created by the training job will be encrypted with the customer-managed encryption key that you specify. [Learn how and when to use CMEK with AI Platform Training](/ai-platform/training/docs/cmek).",
    }).exactOptional(),
    evaluatorConfig: GoogleCloudMlV1ReplicaConfigSchema.meta({
      description:
        'Optional. The configuration for evaluators. You should only set `evaluatorConfig.acceleratorConfig` if `evaluatorType` is set to a Compute Engine machine type. [Learn about restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu) Set `evaluatorConfig.imageUri` only if you build a custom image for your evaluator. If `evaluatorConfig.imageUri` has not been set, AI Platform uses the value of `masterConfig.imageUri`. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
    }).exactOptional(),
    evaluatorCount: z
      .string()
      .meta({
        description:
          'Optional. The number of evaluator replicas to use for the training job. Each replica in the cluster will be of the type specified in `evaluator_type`. This value can only be used when `scale_tier` is set to `CUSTOM`. If you set this value, you must also set `evaluator_type`. The default value is zero.',
      })
      .exactOptional(),
    evaluatorType: z
      .string()
      .meta({
        description:
          "Optional. Specifies the type of virtual machine to use for your training job's evaluator nodes. The supported values are the same as those described in the entry for `masterType`. This value must be consistent with the category of machine type that `masterType` uses. In other words, both must be Compute Engine machine types or both must be legacy machine types. This value must be present when `scaleTier` is set to `CUSTOM` and `evaluatorCount` is greater than zero.",
      })
      .exactOptional(),
    hyperparameters: GoogleCloudMlV1HyperparameterSpecSchema.meta({
      description: 'Optional. The set of Hyperparameters to tune.',
    }).exactOptional(),
    jobDir: z
      .string()
      .meta({
        description:
          "Optional. A Google Cloud Storage path in which to store training outputs and other data needed for training. This path is passed to your TensorFlow program as the '--job-dir' command-line argument. The benefit of specifying this field is that Cloud ML validates the path for use in training.",
      })
      .exactOptional(),
    masterConfig: GoogleCloudMlV1ReplicaConfigSchema.meta({
      description:
        'Optional. The configuration for your master worker. You should only set `masterConfig.acceleratorConfig` if `masterType` is set to a Compute Engine machine type. Learn about [restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu) Set `masterConfig.imageUri` only if you build a custom image. Only one of `masterConfig.imageUri` and `runtimeVersion` should be set. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
    }).exactOptional(),
    masterType: z
      .string()
      .meta({
        description:
          "Optional. Specifies the type of virtual machine to use for your training job's master worker. You must specify this field when `scaleTier` is set to `CUSTOM`. You can use certain Compute Engine machine types directly in this field. See the [list of compatible Compute Engine machine types](/ai-platform/training/docs/machine-types#compute-engine-machine-types). Alternatively, you can use the certain legacy machine types in this field. See the [list of legacy machine types](/ai-platform/training/docs/machine-types#legacy-machine-types). Finally, if you want to use a TPU for training, specify `cloud_tpu` in this field. Learn more about the [special configuration options for training with TPUs](/ai-platform/training/docs/using-tpus#configuring_a_custom_tpu_machine).",
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'Optional. The full name of the [Compute Engine network](/vpc/docs/vpc) to which the Job is peered. For example, `projects/12345/global/networks/myVPC`. The format of this field is `projects/{project}/global/networks/{network}`, where {project} is a project number (like `12345`) and {network} is network name. Private services access must already be configured for the network. If left unspecified, the Job is not peered with any network. [Learn about using VPC Network Peering.](/ai-platform/training/docs/vpc-peering).',
      })
      .exactOptional(),
    packageUris: z
      .array(z.string())
      .meta({
        description:
          'Required. The Google Cloud Storage location of the packages with the training program and any additional dependencies. The maximum number of package URIs is 100.',
      })
      .exactOptional(),
    parameterServerConfig: GoogleCloudMlV1ReplicaConfigSchema.meta({
      description:
        'Optional. The configuration for parameter servers. You should only set `parameterServerConfig.acceleratorConfig` if `parameterServerType` is set to a Compute Engine machine type. [Learn about restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu) Set `parameterServerConfig.imageUri` only if you build a custom image for your parameter server. If `parameterServerConfig.imageUri` has not been set, AI Platform uses the value of `masterConfig.imageUri`. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
    }).exactOptional(),
    parameterServerCount: z
      .string()
      .meta({
        description:
          'Optional. The number of parameter server replicas to use for the training job. Each replica in the cluster will be of the type specified in `parameter_server_type`. This value can only be used when `scale_tier` is set to `CUSTOM`. If you set this value, you must also set `parameter_server_type`. The default value is zero.',
      })
      .exactOptional(),
    parameterServerType: z
      .string()
      .meta({
        description:
          "Optional. Specifies the type of virtual machine to use for your training job's parameter server. The supported values are the same as those described in the entry for `master_type`. This value must be consistent with the category of machine type that `masterType` uses. In other words, both must be Compute Engine machine types or both must be legacy machine types. This value must be present when `scaleTier` is set to `CUSTOM` and `parameter_server_count` is greater than zero.",
      })
      .exactOptional(),
    pythonModule: z
      .string()
      .meta({
        description: 'Required. The Python module name to run after installing the packages.',
      })
      .exactOptional(),
    pythonVersion: z
      .string()
      .meta({
        description:
          "Optional. The version of Python used in training. You must either specify this field or specify `masterConfig.imageUri`. The following Python versions are available: * Python '3.7' is available when `runtime_version` is set to '1.15' or later. * Python '3.5' is available when `runtime_version` is set to a version from '1.4' to '1.14'. * Python '2.7' is available when `runtime_version` is set to '1.15' or earlier. Read more about the Python versions available for [each runtime version](/ml-engine/docs/runtime-version-list).",
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'Required. The region to run the training job in. See the [available regions](/ai-platform/training/docs/regions) for AI Platform Training.',
      })
      .exactOptional(),
    runtimeVersion: z
      .string()
      .meta({
        description:
          'Optional. The AI Platform runtime version to use for training. You must either specify this field or specify `masterConfig.imageUri`. For more information, see the [runtime version list](/ai-platform/training/docs/runtime-version-list) and learn [how to manage runtime versions](/ai-platform/training/docs/versioning).',
      })
      .exactOptional(),
    scaleTier: z
      .enum(['BASIC', 'STANDARD_1', 'PREMIUM_1', 'BASIC_GPU', 'BASIC_TPU', 'CUSTOM'])
      .meta({
        description:
          'Required. Specifies the machine types, the number of replicas for workers and parameter servers.',
      })
      .exactOptional(),
    scheduling: GoogleCloudMlV1SchedulingSchema.meta({
      description: 'Optional. Scheduling options for a training job.',
    }).exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Optional. The email address of a service account to use when running the training appplication. You must have the `iam.serviceAccounts.actAs` permission for the specified service account. In addition, the AI Platform Training Google-managed service account must have the `roles/iam.serviceAccountAdmin` role for the specified service account. [Learn more about configuring a service account.](/ai-platform/training/docs/custom-service-account) If not specified, the AI Platform Training Google-managed service account is used by default.',
      })
      .exactOptional(),
    useChiefInTfConfig: z
      .boolean()
      .meta({
        description:
          "Optional. Use `chief` instead of `master` in the `TF_CONFIG` environment variable when training with a custom container. Defaults to `false`. [Learn more about this field.](/ai-platform/training/docs/distributed-training-details#chief-versus-master) This field has no effect for training jobs that don't use a custom container.",
      })
      .exactOptional(),
    workerConfig: GoogleCloudMlV1ReplicaConfigSchema.meta({
      description:
        'Optional. The configuration for workers. You should only set `workerConfig.acceleratorConfig` if `workerType` is set to a Compute Engine machine type. [Learn about restrictions on accelerator configurations for training.](/ai-platform/training/docs/using-gpus#compute-engine-machine-types-with-gpu) Set `workerConfig.imageUri` only if you build a custom image for your worker. If `workerConfig.imageUri` has not been set, AI Platform uses the value of `masterConfig.imageUri`. Learn more about [configuring custom containers](/ai-platform/training/docs/distributed-training-containers).',
    }).exactOptional(),
    workerCount: z
      .string()
      .meta({
        description:
          'Optional. The number of worker replicas to use for the training job. Each replica in the cluster will be of the type specified in `worker_type`. This value can only be used when `scale_tier` is set to `CUSTOM`. If you set this value, you must also set `worker_type`. The default value is zero.',
      })
      .exactOptional(),
    workerType: z
      .string()
      .meta({
        description:
          "Optional. Specifies the type of virtual machine to use for your training job's worker nodes. The supported values are the same as those described in the entry for `masterType`. This value must be consistent with the category of machine type that `masterType` uses. In other words, both must be Compute Engine machine types or both must be legacy machine types. If you use `cloud_tpu` for this value, see special instructions for [configuring a custom TPU machine](/ml-engine/docs/tensorflow/using-tpus#configuring_a_custom_tpu_machine). This value must be present when `scaleTier` is set to `CUSTOM` and `workerCount` is greater than zero.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents input parameters for a training job. When using the gcloud command to submit your training job, you can specify the input parameters as command-line arguments and/or in a YAML configuration file referenced from the --config command-line argument. For details, see the guide to [submitting a training job](/ai-platform/training/docs/training-jobs).',
  })

export type GoogleCloudMlV1TrainingInput = z.infer<typeof GoogleCloudMlV1TrainingInputSchema>

export const GoogleCloudMlV1TrainingOutputSchema = z
  .object({
    builtInAlgorithmOutput: GoogleCloudMlV1BuiltInAlgorithmOutputSchema.meta({
      description:
        'Details related to built-in algorithms jobs. Only set for built-in algorithms jobs.',
    }).exactOptional(),
    completedTrialCount: z
      .string()
      .meta({
        description:
          'The number of hyperparameter tuning trials that completed successfully. Only set for hyperparameter tuning jobs.',
      })
      .exactOptional(),
    consumedMLUnits: z
      .number()
      .meta({ description: 'The amount of ML units consumed by the job.' })
      .exactOptional(),
    hyperparameterMetricTag: z
      .string()
      .meta({
        description:
          'The TensorFlow summary tag name used for optimizing hyperparameter tuning trials. See [`HyperparameterSpec.hyperparameterMetricTag`](#HyperparameterSpec.FIELDS.hyperparameter_metric_tag) for more information. Only set for hyperparameter tuning jobs.',
      })
      .exactOptional(),
    isBuiltInAlgorithmJob: z
      .boolean()
      .meta({ description: 'Whether this job is a built-in Algorithm job.' })
      .exactOptional(),
    isHyperparameterTuningJob: z
      .boolean()
      .meta({ description: 'Whether this job is a hyperparameter tuning job.' })
      .exactOptional(),
    trials: z
      .array(GoogleCloudMlV1HyperparameterOutputSchema)
      .meta({
        description:
          'Results for individual Hyperparameter trials. Only set for hyperparameter tuning jobs.',
      })
      .exactOptional(),
    webAccessUris: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Output only. URIs for accessing [interactive shells](https://cloud.google.com/ai-platform/training/docs/monitor-debug-interactive-shell) (one URI for each training node). Only available if training_input.enable_web_access is `true`. The keys are names of each node in the training job; for example, `master-replica-0` for the master node, `worker-replica-0` for the first worker, and `ps-replica-0` for the first parameter server. The values are the URIs for each node's interactive shell.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents results of a training job. Output only.' })

export type GoogleCloudMlV1TrainingOutput = z.infer<typeof GoogleCloudMlV1TrainingOutputSchema>

export const GoogleCloudMlV1JobSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. When the job was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. When the job processing was completed.' })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({ description: 'Output only. The details of a failure or a cancellation.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a job from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform job updates in order to avoid race conditions: An `etag` is returned in the response to `GetJob`, and systems are expected to put that etag in the request to `UpdateJob` to ensure that their change will be applied to the same version of the job.',
      })
      .exactOptional(),
    jobId: z
      .string()
      .meta({ description: 'Required. The user-specified id of the job.' })
      .exactOptional(),
    jobPosition: z
      .string()
      .meta({
        description:
          "Output only. It's only effect when the job is in QUEUED state. If it's positive, it indicates the job's position in the job scheduler. It's 0 when the job is already scheduled.",
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. One or more labels that you can add, to organize your jobs. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels.',
      })
      .exactOptional(),
    predictionInput: GoogleCloudMlV1PredictionInputSchema.meta({
      description: 'Input parameters to create a prediction job.',
    }).exactOptional(),
    predictionOutput: GoogleCloudMlV1PredictionOutputSchema.meta({
      description: 'The current prediction job result.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. When the job processing was started.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'QUEUED',
        'PREPARING',
        'RUNNING',
        'SUCCEEDED',
        'FAILED',
        'CANCELLING',
        'CANCELLED',
      ])
      .meta({ description: 'Output only. The detailed state of a job.' })
      .exactOptional(),
    trainingInput: GoogleCloudMlV1TrainingInputSchema.meta({
      description: 'Input parameters to create a training job.',
    }).exactOptional(),
    trainingOutput: GoogleCloudMlV1TrainingOutputSchema.meta({
      description: 'The current training job result.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a training or prediction job.' })

export type GoogleCloudMlV1Job = z.infer<typeof GoogleCloudMlV1JobSchema>

export const GoogleCloudMlV1ListJobsResponseSchema = z
  .object({
    jobs: z
      .array(GoogleCloudMlV1JobSchema)
      .meta({ description: 'The list of jobs.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListJobs method.' })

export type GoogleCloudMlV1ListJobsResponse = z.infer<typeof GoogleCloudMlV1ListJobsResponseSchema>

export const GoogleCloudMlV1LocationSchema = z.object({
  capabilities: z
    .array(GoogleCloudMlV1CapabilitySchema)
    .meta({ description: 'Capabilities available in the location.' })
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type GoogleCloudMlV1Location = z.infer<typeof GoogleCloudMlV1LocationSchema>

export const GoogleCloudMlV1ListLocationsResponseSchema = z.object({
  locations: z
    .array(GoogleCloudMlV1LocationSchema)
    .meta({ description: 'Locations where at least one type of CMLE capability is available.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
    })
    .exactOptional(),
})

export type GoogleCloudMlV1ListLocationsResponse = z.infer<
  typeof GoogleCloudMlV1ListLocationsResponseSchema
>

export const GoogleCloudMlV1ManualScalingSchema = z
  .object({
    nodes: z
      .int32()
      .meta({
        description:
          'The number of nodes to allocate for this model. These nodes are always up, starting from the time the model is deployed, so the cost of operating this model will be proportional to `nodes` * number of hours since last billing cycle plus the cost for each prediction performed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for manually scaling a model.' })

export type GoogleCloudMlV1ManualScaling = z.infer<typeof GoogleCloudMlV1ManualScalingSchema>

export const GoogleCloudMlV1RequestLoggingConfigSchema = z
  .object({
    bigqueryTableName: z
      .string()
      .meta({
        description:
          'Required. Fully qualified BigQuery table name in the following format: " project_id.dataset_name.table_name" The specified table must already exist, and the "Cloud ML Service Agent" for your project must have permission to write to it. The table must have the following [schema](/bigquery/docs/schemas): Field nameType Mode model STRING REQUIRED model_version STRING REQUIRED time TIMESTAMP REQUIRED raw_data STRING REQUIRED raw_prediction STRING NULLABLE groundtruth STRING NULLABLE ',
      })
      .exactOptional(),
    samplingPercentage: z
      .number()
      .meta({
        description:
          'Percentage of requests to be logged, expressed as a fraction from 0 to 1. For example, if you want to log 10% of requests, enter `0.1`. The sampling window is the lifetime of the model version. Defaults to 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for logging request-response pairs to a BigQuery table. Online prediction requests to a model version and the responses to these requests are converted to raw strings and saved to the specified BigQuery table. Logging is constrained by [BigQuery quotas and limits](/bigquery/quotas). If your project exceeds BigQuery quotas or limits, AI Platform Prediction does not log request-response pairs, but it continues to serve predictions. If you are using [continuous evaluation](/ml-engine/docs/continuous-evaluation/), you do not need to specify this configuration manually. Setting up continuous evaluation automatically enables logging of request-response pairs.',
  })

export type GoogleCloudMlV1RequestLoggingConfig = z.infer<
  typeof GoogleCloudMlV1RequestLoggingConfigSchema
>

export const GoogleCloudMlV1RouteMapSchema = z
  .object({
    health: z
      .string()
      .meta({
        description:
          'HTTP path on the container to send health checkss to. AI Platform Prediction intermittently sends GET requests to this path on the container\'s IP address and port to check that the container is healthy. Read more about [health checks](/ai-platform/prediction/docs/custom-container-requirements#checks). For example, if you set this field to `/bar`, then AI Platform Prediction intermittently sends a GET request to the `/bar` path on the port of your container specified by the first value of Version.container.ports. If you don\'t specify this field, it defaults to the following value: /v1/models/ MODEL/versions/VERSION The placeholders in this value are replaced as follows: * MODEL: The name of the parent Model. This does not include the "projects/PROJECT_ID/models/" prefix that the API returns in output; it is the bare model name, as provided to projects.models.create. * VERSION: The name of the model version. This does not include the "projects/PROJECT_ID /models/MODEL/versions/" prefix that the API returns in output; it is the bare version name, as provided to projects.models.versions.create.',
      })
      .exactOptional(),
    predict: z
      .string()
      .meta({
        description:
          'HTTP path on the container to send prediction requests to. AI Platform Prediction forwards requests sent using projects.predict to this path on the container\'s IP address and port. AI Platform Prediction then returns the container\'s response in the API response. For example, if you set this field to `/foo`, then when AI Platform Prediction receives a prediction request, it forwards the request body in a POST request to the `/foo` path on the port of your container specified by the first value of Version.container.ports. If you don\'t specify this field, it defaults to the following value: /v1/models/MODEL/versions/VERSION:predict The placeholders in this value are replaced as follows: * MODEL: The name of the parent Model. This does not include the "projects/PROJECT_ID/models/" prefix that the API returns in output; it is the bare model name, as provided to projects.models.create. * VERSION: The name of the model version. This does not include the "projects/PROJECT_ID/models/MODEL/versions/" prefix that the API returns in output; it is the bare version name, as provided to projects.models.versions.create.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies HTTP paths served by a custom container. AI Platform Prediction sends requests to these paths on the container; the custom container must run an HTTP server that responds to these requests with appropriate responses. Read [Custom container requirements](/ai-platform/prediction/docs/custom-container-requirements) for details on how to create your container image to meet these requirements.',
  })

export type GoogleCloudMlV1RouteMap = z.infer<typeof GoogleCloudMlV1RouteMapSchema>

export const GoogleCloudMlV1VersionSchema = z
  .object({
    acceleratorConfig: GoogleCloudMlV1AcceleratorConfigSchema.meta({
      description:
        'Optional. Accelerator config for using GPUs for online prediction (beta). Only specify this field if you have specified a Compute Engine (N1) machine type in the `machineType` field. Learn more about [using GPUs for online prediction](/ml-engine/docs/machine-types-online-prediction#gpus).',
    }).exactOptional(),
    autoScaling: GoogleCloudMlV1AutoScalingSchema.meta({
      description:
        "Automatically scale the number of nodes used to serve the model in response to increases and decreases in traffic. Care should be taken to ramp up traffic according to the model's ability to scale or you will start seeing increases in latency and 429 response codes.",
    }).exactOptional(),
    container: GoogleCloudMlV1ContainerSpecSchema.meta({
      description:
        'Optional. Specifies a custom container to use for serving predictions. If you specify this field, then `machineType` is required. If you specify this field, then `deploymentUri` is optional. If you specify this field, then you must not specify `runtimeVersion`, `packageUris`, `framework`, `pythonVersion`, or `predictionClass`.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the version was created.' })
      .exactOptional(),
    deploymentUri: z
      .string()
      .meta({
        description:
          'The Cloud Storage URI of a directory containing trained model artifacts to be used to create the model version. See the [guide to deploying models](/ai-platform/prediction/docs/deploying-models) for more information. The total number of files under this directory must not exceed 1000. During projects.models.versions.create, AI Platform Prediction copies all files from the specified directory to a location managed by the service. From then on, AI Platform Prediction uses these copies of the model artifacts to serve predictions, not the original files in Cloud Storage, so this location is useful only as a historical record. If you specify container, then this field is optional. Otherwise, it is required. Learn [how to use this field with a custom container](/ai-platform/prediction/docs/custom-container-requirements#artifacts).',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional. The description specified for the version when it was created.',
      })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({ description: 'Output only. The details of a failure or a cancellation.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a model from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform model updates in order to avoid race conditions: An `etag` is returned in the response to `GetVersion`, and systems are expected to put that etag in the request to `UpdateVersion` to ensure that their change will be applied to the model as intended.',
      })
      .exactOptional(),
    explanationConfig: GoogleCloudMlV1ExplanationConfigSchema.meta({
      description:
        "Optional. Configures explainability features on the model's version. Some explanation features require additional metadata to be loaded as part of the model payload.",
    }).exactOptional(),
    framework: z
      .enum(['FRAMEWORK_UNSPECIFIED', 'TENSORFLOW', 'SCIKIT_LEARN', 'XGBOOST'])
      .meta({
        description:
          "Optional. The machine learning framework AI Platform uses to train this version of the model. Valid values are `TENSORFLOW`, `SCIKIT_LEARN`, `XGBOOST`. If you do not specify a framework, AI Platform will analyze files in the deployment_uri to determine a framework. If you choose `SCIKIT_LEARN` or `XGBOOST`, you must also set the runtime version of the model to 1.4 or greater. Do **not** specify a framework if you're deploying a [custom prediction routine](/ai-platform/prediction/docs/custom-prediction-routines) or if you're using a [custom container](/ai-platform/prediction/docs/use-custom-container).",
      })
      .exactOptional(),
    isDefault: z
      .boolean()
      .meta({
        description:
          'Output only. If true, this version will be used to handle prediction requests that do not specify a version. You can change the default version by calling projects.methods.versions.setDefault.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. One or more labels that you can add, to organize your model versions. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels. Note that this field is not updatable for mls1* models.',
      })
      .exactOptional(),
    lastMigrationModelId: z
      .string()
      .meta({
        description:
          'Output only. The [AI Platform (Unified) `Model`](https://cloud.google.com/ai-platform-unified/docs/reference/rest/v1beta1/projects.locations.models) ID for the last [model migration](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
        readOnly: true,
      })
      .exactOptional(),
    lastMigrationTime: z
      .string()
      .meta({
        description:
          'Output only. The last time this version was successfully [migrated to AI Platform (Unified)](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
        readOnly: true,
      })
      .exactOptional(),
    lastUseTime: z
      .string()
      .meta({ description: 'Output only. The time the version was last used for prediction.' })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'Optional. The type of machine on which to serve the model. Currently only applies to online prediction service. To learn about valid values for this field, read [Choosing a machine type for online prediction](/ai-platform/prediction/docs/machine-types-online-prediction). If this field is not specified and you are using a [regional endpoint](/ai-platform/prediction/docs/regional-endpoints), then the machine type defaults to `n1-standard-2`. If this field is not specified and you are using the global endpoint (`ml.googleapis.com`), then the machine type defaults to `mls1-c1-m2`.',
      })
      .exactOptional(),
    manualScaling: GoogleCloudMlV1ManualScalingSchema.meta({
      description:
        'Manually select the number of nodes to use for serving the model. You should generally use `auto_scaling` with an appropriate `min_nodes` instead, but this option is available if you want more predictable billing. Beware that latency and error rates will increase if the traffic exceeds that capability of the system to serve it based on the selected number of nodes.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The name specified for the version when it was created. The version name must be unique within the model it is created in.',
      })
      .exactOptional(),
    packageUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. Cloud Storage paths (`gs://…`) of packages for [custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines) or [scikit-learn pipelines with custom code](/ml-engine/docs/scikit/exporting-for-prediction#custom-pipeline-code). For a custom prediction routine, one of these packages must contain your Predictor class (see [`predictionClass`](#Version.FIELDS.prediction_class)). Additionally, include any dependencies used by your Predictor or scikit-learn pipeline uses that are not already included in your selected [runtime version](/ml-engine/docs/tensorflow/runtime-version-list). If you specify this field, you must also set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater.',
      })
      .exactOptional(),
    predictionClass: z
      .string()
      .meta({
        description:
          'Optional. The fully qualified name (module_name.class_name) of a class that implements the Predictor interface described in this reference field. The module containing this class should be included in a package provided to the [`packageUris` field](#Version.FIELDS.package_uris). Specify this field if and only if you are deploying a [custom prediction routine (beta)](/ml-engine/docs/tensorflow/custom-prediction-routines). If you specify this field, you must set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater and you must set `machineType` to a [legacy (MLS1) machine type](/ml-engine/docs/machine-types-online-prediction). The following code sample provides the Predictor interface: class Predictor(object): """Interface for constructing custom predictors.""" def predict(self, instances, **kwargs): """Performs custom prediction. Instances are the decoded values from the request. They have already been deserialized from JSON. Args: instances: A list of prediction input instances. **kwargs: A dictionary of keyword args provided as additional fields on the predict request body. Returns: A list of outputs containing the prediction results. This list must be JSON serializable. """ raise NotImplementedError() @classmethod def from_path(cls, model_dir): """Creates an instance of Predictor using the given path. Loading of the predictor should be done in this method. Args: model_dir: The local directory that contains the exported model file along with any additional files uploaded when creating the version resource. Returns: An instance implementing this Predictor class. """ raise NotImplementedError() Learn more about [the Predictor interface and custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines).',
      })
      .exactOptional(),
    pythonVersion: z
      .string()
      .meta({
        description:
          "Required. The version of Python used in prediction. The following Python versions are available: * Python '3.7' is available when `runtime_version` is set to '1.15' or later. * Python '3.5' is available when `runtime_version` is set to a version from '1.4' to '1.14'. * Python '2.7' is available when `runtime_version` is set to '1.15' or earlier. Read more about the Python versions available for [each runtime version](/ml-engine/docs/runtime-version-list).",
      })
      .exactOptional(),
    requestLoggingConfig: GoogleCloudMlV1RequestLoggingConfigSchema.meta({
      description:
        'Optional. *Only* specify this field in a projects.models.versions.patch request. Specifying it in a projects.models.versions.create request has no effect. Configures the request-response pair logging on predictions from this Version.',
    }).exactOptional(),
    routes: GoogleCloudMlV1RouteMapSchema.meta({
      description:
        'Optional. Specifies paths on a custom container\'s HTTP server where AI Platform Prediction sends certain requests. If you specify this field, then you must also specify the `container` field. If you specify the `container` field and do not specify this field, it defaults to the following: ```json { "predict": "/v1/models/MODEL/versions/VERSION:predict", "health": "/v1/models/MODEL/versions/VERSION" } ``` See RouteMap for more details about these default values.',
    }).exactOptional(),
    runtimeVersion: z
      .string()
      .meta({
        description:
          'Required. The AI Platform runtime version to use for this deployment. For more information, see the [runtime version list](/ml-engine/docs/runtime-version-list) and [how to manage runtime versions](/ml-engine/docs/versioning).',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Optional. Specifies the service account for resource access control. If you specify this field, then you must also specify either the `containerSpec` or the `predictionClass` field. Learn more about [using a custom service account](/ai-platform/prediction/docs/custom-service-account).',
      })
      .exactOptional(),
    state: z
      .enum(['UNKNOWN', 'READY', 'CREATING', 'FAILED', 'DELETING', 'UPDATING'])
      .meta({ description: 'Output only. The state of a version.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a version of the model. Each version is a trained model deployed in the cloud, ready to handle prediction requests. A model can have multiple versions. You can get information about all of the versions of a given model by calling projects.models.versions.list.',
  })

export type GoogleCloudMlV1Version = z.infer<typeof GoogleCloudMlV1VersionSchema>

export const GoogleCloudMlV1ModelSchema = z
  .object({
    defaultVersion: GoogleCloudMlV1VersionSchema.meta({
      description:
        'Output only. The default version of the model. This version will be used to handle prediction requests that do not specify a version. You can change the default version by calling projects.models.versions.setDefault.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional. The description specified for the model when it was created.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a model from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform model updates in order to avoid race conditions: An `etag` is returned in the response to `GetModel`, and systems are expected to put that etag in the request to `UpdateModel` to ensure that their change will be applied to the model as intended.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. One or more labels that you can add, to organize your models. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels. Note that this field is not updatable for mls1* models.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The name specified for the model when it was created. The model name must be unique within the project it is created in.',
      })
      .exactOptional(),
    onlinePredictionConsoleLogging: z
      .boolean()
      .meta({
        description:
          'Optional. If true, online prediction nodes send `stderr` and `stdout` streams to Cloud Logging. These can be more verbose than the standard access logs (see `onlinePredictionLogging`) and can incur higher cost. However, they are helpful for debugging. Note that [logs may incur a cost](/stackdriver/pricing), especially if your project receives prediction requests at a high QPS. Estimate your costs before enabling this option. Default is false.',
      })
      .exactOptional(),
    onlinePredictionLogging: z
      .boolean()
      .meta({
        description:
          'Optional. If true, online prediction access logs are sent to Cloud Logging. These logs are like standard server access logs, containing information like timestamp and latency for each request. Note that [logs may incur a cost](/stackdriver/pricing), especially if your project receives prediction requests at a high queries per second rate (QPS). Estimate your costs before enabling this option. Default is false.',
      })
      .exactOptional(),
    regions: z
      .array(z.string())
      .meta({
        description:
          "Optional. The list of regions where the model is going to be deployed. Only one region per model is supported. Defaults to 'us-central1' if nothing is set. See the available regions for AI Platform services. Note: * No matter where a model is deployed, it can always be accessed by users from anywhere, both for online and batch prediction. * The region for a batch prediction job is set by the region field when submitting the batch prediction job and does not take its value from this field.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a machine learning solution. A model can have multiple versions, each of which is a deployed, trained model ready to receive prediction requests. The model itself is just a container.',
  })

export type GoogleCloudMlV1Model = z.infer<typeof GoogleCloudMlV1ModelSchema>

export const GoogleCloudMlV1ListModelsResponseSchema = z
  .object({
    models: z
      .array(GoogleCloudMlV1ModelSchema)
      .meta({ description: 'The list of models.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListModels method.' })

export type GoogleCloudMlV1ListModelsResponse = z.infer<
  typeof GoogleCloudMlV1ListModelsResponseSchema
>

export const GoogleCloudMlV1ListOptimalTrialsRequestSchema = z
  .object({})
  .meta({ description: 'The request message for the ListTrials service method.' })

export type GoogleCloudMlV1ListOptimalTrialsRequest = z.infer<
  typeof GoogleCloudMlV1ListOptimalTrialsRequestSchema
>

export const GoogleCloudMlV1TrialSchema = z
  .object({
    clientId: z
      .string()
      .meta({
        description:
          'Output only. The identifier of the client that originally requested this trial.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: "Output only. Time at which the trial's status changed to COMPLETED.",
        readOnly: true,
      })
      .exactOptional(),
    finalMeasurement: GoogleCloudMlV1MeasurementSchema.meta({
      description: 'The final measurement containing the objective value.',
    }).exactOptional(),
    infeasibleReason: z
      .string()
      .meta({
        description:
          'Output only. A human readable string describing why the trial is infeasible. This should only be set if trial_infeasible is true.',
        readOnly: true,
      })
      .exactOptional(),
    measurements: z
      .array(GoogleCloudMlV1MeasurementSchema)
      .meta({
        description:
          'A list of measurements that are strictly lexicographically ordered by their induced tuples (steps, elapsed_time). These are used for early stopping computations.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. Name of the trial assigned by the service.',
        readOnly: true,
      })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudMlV1TrialParameterSchema)
      .meta({ description: 'The parameters of the trial.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. Time at which the trial was started.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'REQUESTED', 'ACTIVE', 'COMPLETED', 'STOPPING'])
      .meta({ description: 'The detailed state of a trial.' })
      .exactOptional(),
    trialInfeasible: z
      .boolean()
      .meta({
        description: 'Output only. If true, the parameters in this trial are not attempted again.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A message representing a trial.' })

export type GoogleCloudMlV1Trial = z.infer<typeof GoogleCloudMlV1TrialSchema>

export const GoogleCloudMlV1ListOptimalTrialsResponseSchema = z
  .object({
    trials: z
      .array(GoogleCloudMlV1TrialSchema)
      .meta({
        description:
          'The pareto-optimal trials for multiple objective study or the optimal trial for single objective study. The definition of pareto-optimal can be checked in wiki page. https://en.wikipedia.org/wiki/Pareto_efficiency',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for the ListOptimalTrials method.' })

export type GoogleCloudMlV1ListOptimalTrialsResponse = z.infer<
  typeof GoogleCloudMlV1ListOptimalTrialsResponseSchema
>

export const GoogleCloudMlV1StudyConfigSchema = z
  .object({
    algorithm: z
      .enum(['ALGORITHM_UNSPECIFIED', 'GAUSSIAN_PROCESS_BANDIT', 'GRID_SEARCH', 'RANDOM_SEARCH'])
      .meta({ description: 'The search algorithm specified for the study.' })
      .exactOptional(),
    automatedStoppingConfig: GoogleCloudMlV1AutomatedStoppingConfigSchema.meta({
      description: 'Configuration for automated stopping of unpromising Trials.',
    }).exactOptional(),
    metrics: z
      .array(GoogleCloudMlV1StudyConfigMetricSpecSchema)
      .meta({ description: 'Metric specs for the study.' })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudMlV1StudyConfigParameterSpecSchema)
      .meta({ description: 'Required. The set of parameters to tune.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents configuration of a study.' })

export type GoogleCloudMlV1StudyConfig = z.infer<typeof GoogleCloudMlV1StudyConfigSchema>

export const GoogleCloudMlV1StudySchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Time at which the study was created.', readOnly: true })
      .exactOptional(),
    inactiveReason: z
      .string()
      .meta({
        description:
          'Output only. A human readable reason why the Study is inactive. This should be empty if a study is ACTIVE or COMPLETED.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of a study.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE', 'COMPLETED'])
      .meta({ description: 'Output only. The detailed state of a study.', readOnly: true })
      .exactOptional(),
    studyConfig: GoogleCloudMlV1StudyConfigSchema.meta({
      description: 'Required. Configuration of the study.',
    }).exactOptional(),
  })
  .meta({ description: 'A message representing a Study.' })

export type GoogleCloudMlV1Study = z.infer<typeof GoogleCloudMlV1StudySchema>

export const GoogleCloudMlV1ListStudiesResponseSchema = z.object({
  studies: z
    .array(GoogleCloudMlV1StudySchema)
    .meta({ description: 'The studies associated with the project.' })
    .exactOptional(),
})

export type GoogleCloudMlV1ListStudiesResponse = z.infer<
  typeof GoogleCloudMlV1ListStudiesResponseSchema
>

export const GoogleCloudMlV1ListTrialsResponseSchema = z
  .object({
    trials: z
      .array(GoogleCloudMlV1TrialSchema)
      .meta({ description: 'The trials associated with the study.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for the ListTrials method.' })

export type GoogleCloudMlV1ListTrialsResponse = z.infer<
  typeof GoogleCloudMlV1ListTrialsResponseSchema
>

export const GoogleCloudMlV1ListVersionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Optional. Pass this token as the `page_token` field of the request for a subsequent call.',
      })
      .exactOptional(),
    versions: z
      .array(GoogleCloudMlV1VersionSchema)
      .meta({ description: 'The list of versions.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListVersions method.' })

export type GoogleCloudMlV1ListVersionsResponse = z.infer<
  typeof GoogleCloudMlV1ListVersionsResponseSchema
>

export const GoogleCloudMlV1OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time the operation was submitted.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time operation processing completed.' })
      .exactOptional(),
    isCancellationRequested: z
      .boolean()
      .meta({ description: 'Indicates whether a request to cancel this operation has been made.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The user labels, inherited from the model or the model version being operated on.',
      })
      .exactOptional(),
    modelName: z
      .string()
      .meta({ description: 'Contains the name of the model associated with the operation.' })
      .exactOptional(),
    operationType: z
      .enum([
        'OPERATION_TYPE_UNSPECIFIED',
        'CREATE_VERSION',
        'DELETE_VERSION',
        'DELETE_MODEL',
        'UPDATE_MODEL',
        'UPDATE_VERSION',
        'UPDATE_CONFIG',
      ])
      .meta({ description: 'The operation type.' })
      .exactOptional(),
    projectNumber: z
      .string()
      .meta({ description: 'Contains the project number associated with the operation.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time operation processing started.' })
      .exactOptional(),
    version: GoogleCloudMlV1VersionSchema.meta({
      description: 'Contains the version associated with the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type GoogleCloudMlV1OperationMetadata = z.infer<
  typeof GoogleCloudMlV1OperationMetadataSchema
>

export const GoogleCloudMlV1PredictRequestSchema = z
  .object({
    httpBody: GoogleApiHttpBodySchema.meta({
      description:
        ' Required. The prediction request body. Refer to the [request body details section](#request-body-details) for more information on how to structure your request.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for predictions to be issued against a trained model.' })

export type GoogleCloudMlV1PredictRequest = z.infer<typeof GoogleCloudMlV1PredictRequestSchema>

export const GoogleCloudMlV1SetDefaultVersionRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the SetDefaultVersion request.' })

export type GoogleCloudMlV1SetDefaultVersionRequest = z.infer<
  typeof GoogleCloudMlV1SetDefaultVersionRequestSchema
>

export const GoogleCloudMlV1StopTrialRequestSchema = z.object({})

export type GoogleCloudMlV1StopTrialRequest = z.infer<typeof GoogleCloudMlV1StopTrialRequestSchema>

export const GoogleCloudMlV1SuggestTrialsMetadataSchema = z
  .object({
    clientId: z
      .string()
      .meta({ description: 'The identifier of the client that is requesting the suggestion.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time operation was submitted.' })
      .exactOptional(),
    study: z
      .string()
      .meta({ description: 'The name of the study that the trial belongs to.' })
      .exactOptional(),
    suggestionCount: z
      .int32()
      .meta({ description: 'The number of suggestions requested.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata field of a google.longrunning.Operation associated with a SuggestTrialsRequest.',
  })

export type GoogleCloudMlV1SuggestTrialsMetadata = z.infer<
  typeof GoogleCloudMlV1SuggestTrialsMetadataSchema
>

export const GoogleCloudMlV1SuggestTrialsRequestSchema = z
  .object({
    clientId: z
      .string()
      .meta({
        description:
          'Required. The identifier of the client that is requesting the suggestion. If multiple SuggestTrialsRequests have the same `client_id`, the service will return the identical suggested trial if the trial is pending, and provide a new trial if the last suggested trial was completed.',
      })
      .exactOptional(),
    suggestionCount: z
      .int32()
      .meta({ description: 'Required. The number of suggestions requested.' })
      .exactOptional(),
  })
  .meta({ description: 'The request message for the SuggestTrial service method.' })

export type GoogleCloudMlV1SuggestTrialsRequest = z.infer<
  typeof GoogleCloudMlV1SuggestTrialsRequestSchema
>

export const GoogleCloudMlV1SuggestTrialsResponseSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'The time at which operation processing completed.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which the operation was started.' })
      .exactOptional(),
    studyState: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE', 'COMPLETED'])
      .meta({ description: 'The state of the study.' })
      .exactOptional(),
    trials: z
      .array(GoogleCloudMlV1TrialSchema)
      .meta({ description: 'A list of trials.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This message will be placed in the response field of a completed google.longrunning.Operation associated with a SuggestTrials request.',
  })

export type GoogleCloudMlV1SuggestTrialsResponse = z.infer<
  typeof GoogleCloudMlV1SuggestTrialsResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type GoogleIamV1AuditLogConfig = z.infer<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(GoogleIamV1AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type GoogleIamV1AuditConfig = z.infer<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type GoogleTypeExpr = z.infer<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = z
  .object({
    condition: GoogleTypeExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = z.infer<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = z
  .object({
    auditConfigs: z
      .array(GoogleIamV1AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(GoogleIamV1BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type GoogleIamV1Policy = z.infer<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = z
  .object({
    policy: GoogleIamV1PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = z.infer<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = z.infer<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = z.infer<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleLongrunningOperationSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleLongrunningOperationSchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1VersionSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameAddMeasurementHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1AddTrialMeasurementRequestSchema,
  response: GoogleCloudMlV1TrialSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1CancelJobRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1NameCheckEarlyStoppingStateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1CheckTrialEarlyStoppingStateRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameCompleteHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1CompleteTrialRequestSchema,
  response: GoogleCloudMlV1TrialSchema,
})

export const postV1NameExplainHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1ExplainRequestSchema,
  response: GoogleApiHttpBodySchema,
})

export const getV1NameGetConfigHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudMlV1GetConfigResponseSchema,
})

export const postV1NamePredictHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1PredictRequestSchema,
  response: GoogleApiHttpBodySchema,
})

export const postV1NameSetDefaultHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1SetDefaultVersionRequestSchema,
  response: GoogleCloudMlV1VersionSchema,
})

export const postV1NameStopHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1StopTrialRequestSchema,
  response: GoogleCloudMlV1TrialSchema,
})

export const getV1ParentJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudMlV1ListJobsResponseSchema,
})

export const postV1ParentJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1JobSchema,
  response: GoogleCloudMlV1JobSchema,
})

export const getV1ParentLocationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudMlV1ListLocationsResponseSchema,
})

export const getV1ParentModelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudMlV1ListModelsResponseSchema,
})

export const postV1ParentModelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1ModelSchema,
  response: GoogleCloudMlV1ModelSchema,
})

export const getV1ParentStudiesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudMlV1ListStudiesResponseSchema,
})

export const postV1ParentStudiesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    studyId: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1StudySchema,
  response: GoogleCloudMlV1StudySchema,
})

export const getV1ParentTrialsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudMlV1ListTrialsResponseSchema,
})

export const postV1ParentTrialsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1TrialSchema,
  response: GoogleCloudMlV1TrialSchema,
})

export const postV1ParentTrialsListOptimalTrialsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1ListOptimalTrialsRequestSchema,
  response: GoogleCloudMlV1ListOptimalTrialsResponseSchema,
})

export const postV1ParentTrialsSuggestHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1SuggestTrialsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudMlV1ListVersionsResponseSchema,
})

export const postV1ParentVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudMlV1VersionSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})

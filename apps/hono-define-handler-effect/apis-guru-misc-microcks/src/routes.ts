import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AbstractExchangeSchema = Schema.Struct({
  type: Schema.Literals(['reqRespPair', 'unidirEvent']).annotate({
    description: 'Discriminant type for identifying kind of exchange',
  }),
}).annotate({ description: 'Abstract bean representing a Service or API Exchange.' })

export type AbstractExchange = Schema.Schema.Type<typeof AbstractExchangeSchema>

export const ArtifactUploadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({ description: 'The artifact to upload' }),
}).annotate({
  description:
    'Artifact to be imported by Microcks.\nThis structure represents a mime-multipart file upload (as specified here: https://swagger.io/docs/specification/describing-request-body/file-upload/)',
})

export type ArtifactUpload = Schema.Schema.Type<typeof ArtifactUploadSchema>

export const BindingSchema = Schema.Struct({
  destinationName: Schema.String.annotate({
    description: 'Name of destination for asynchronous messages of this operation',
  }),
  destinationType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of destination for asynchronous messages of this operation',
    }),
  ),
  keyType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of key for Kafka messages' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP method for WebSocket binding' }),
  ),
  persistent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Persistent attribute for MQTT binding' }),
  ),
  qoS: Schema.optionalKey(
    Schema.String.annotate({ description: 'Quality of Service attribute for MQTT binding' }),
  ),
  type: Schema.Literals(['KAFKA', 'MQTT', 'WS', 'AMQP', 'NATS', 'GOOGLEPUBSUB']).annotate({
    description: 'Protocol binding identifier',
  }),
}).annotate({ description: 'Protocol binding details for asynchronous operations' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const CounterSchema = Schema.Struct({
  counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of items in a resource collection',
    }),
  ),
}).annotate({
  description: 'A simple Counter type.',
  jsonSchemaExamples: ['{\n    "counter": 12\n}'],
})

export type Counter = Schema.Schema.Type<typeof CounterSchema>

export const CounterMapSchema = Schema.Record(Schema.String, Schema.Number).annotate({
  description: 'A generic map of counter',
})

export type CounterMap = Schema.Schema.Type<typeof CounterMapSchema>

export const DailyInvocationStatisticSchema = Schema.Struct({
  dailyCount: Schema.Number.annotate({
    description: 'The number of service mock invocations on this day',
  }),
  day: Schema.String.annotate({
    description: 'The day (formatted as yyyyMMdd string) represented by this statistic',
  }),
  hourlyCount: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The number of service mock invocations per hour of the day (keys range from 0 to 23)',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier of this statistic object' }),
  minuteCount: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The number of service mock invocations per minute of the day (keys range from 0 to 1439)',
    }),
  ),
  serviceName: Schema.String.annotate({
    description: 'The name of the service this statistic is related to',
  }),
  serviceVersion: Schema.String.annotate({
    description: 'The version of the service this statistic is related to',
  }),
}).annotate({ description: 'The daily statistic of a service mock invocations' })

export type DailyInvocationStatistic = Schema.Schema.Type<typeof DailyInvocationStatisticSchema>

export const HeaderSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Unique distinct name of this Header' }),
  values: Schema.Array(Schema.String).annotate({ description: 'Values for this Header' }),
}).annotate({ description: 'Transport headers for both Requests and Responses' })

export type Header = Schema.Schema.Type<typeof HeaderSchema>

export const EventMessageSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body content for this message' }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(HeaderSchema).annotate({ description: 'Headers for this message' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier of this message' }),
  mediaType: Schema.String.annotate({ description: 'Content type of message' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique distinct name of this message' }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of Operation this message is associated to',
    }),
  ),
  testCaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of TestCase this message is attached (in case of a test)',
    }),
  ),
}).annotate({ description: '' })

export type EventMessage = Schema.Schema.Type<typeof EventMessageSchema>

export const RequestSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body content for this request' }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(HeaderSchema).annotate({ description: 'Headers for this Request' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of Request' })),
  name: Schema.String.annotate({ description: 'Unique distinct name of this Request' }),
  operationId: Schema.String.annotate({
    description: 'Identifier of Operation this Request is associated to',
  }),
  testCaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of TestCase this Request is attached (in case of a test)',
    }),
  ),
}).annotate({ description: 'A mock invocation or test request' })

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const ResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body content of this Response' }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(HeaderSchema).annotate({ description: 'Headers for this Response' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of Response' })),
  name: Schema.String.annotate({ description: 'Unique distinct name of this Response' }),
  operationId: Schema.String.annotate({
    description: 'Identifier of Operation this Response is associated to',
  }),
  testCaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of TestCase this Response is attached (in case of a test)',
    }),
  ),
}).annotate({ description: 'A mock invocation or test response' })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const RequestResponsePairSchema = (() => {
  const M0 = Schema.Struct({
    request: RequestSchema.annotate({ description: 'The request part of the pair' }),
    response: ResponseSchema.annotate({ description: 'The Response part of the pair' }),
  })
  const M1 = AbstractExchangeSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Request associated with corresponding Response' })

export type RequestResponsePair = Schema.Schema.Type<typeof RequestResponsePairSchema>

export const UnidirectionalEventSchema = (() => {
  const M0 = Schema.Struct({
    eventMessage: EventMessageSchema.annotate({
      description: 'Asynchronous message for this unidirectional event',
    }),
  })
  const M1 = AbstractExchangeSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Representation of an unidirectional exchange as an event message' })

export type UnidirectionalEvent = Schema.Schema.Type<typeof UnidirectionalEventSchema>

export const ExchangeSchema = Schema.Union([
  (() => {
    const M0 = RequestResponsePairSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reqRespPair') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UnidirectionalEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('unidirEvent') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'Abstract representation of a Service or API exchange type (request/response, event based, ...)',
})

export type Exchange = Schema.Schema.Type<typeof ExchangeSchema>

export const FeaturesConfigSchema = Schema.Struct({
  'async-api': Schema.optionalKey(
    Schema.Struct({
      'default-binding': Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.String),
      'endpoint-AMQP': Schema.optionalKey(Schema.String),
      'endpoint-GOOGLEPUBSUB': Schema.optionalKey(Schema.String),
      'endpoint-KAFKA': Schema.optionalKey(Schema.String),
      'endpoint-MQTT': Schema.optionalKey(Schema.String),
      'endpoint-NATS': Schema.optionalKey(Schema.String),
      'endpoint-WS': Schema.optionalKey(Schema.String),
      frequencies: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Asynchronous feature properties' }),
  ),
  'microcks-hub': Schema.optionalKey(
    Schema.Struct({
      'allowed-roles': Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.String),
      endpoint: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Microcks Hub feature properties' }),
  ),
  'repository-filter': Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.String),
      'label-key': Schema.optionalKey(Schema.String),
      'label-label': Schema.optionalKey(Schema.String),
      'label-list': Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Repository filtering feature properties' }),
  ),
  'repository-tenancy': Schema.optionalKey(
    Schema.Struct({
      'artifact-import-allowed-roles': Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Repository tenancy feature properties' }),
  ),
}).annotate({
  description: 'Representation of optional features configuration used by Microcks server',
  jsonSchemaExamples: [
    {
      'async-api': {
        'default-binding': 'KAFKA',
        enabled: 'false',
        'endpoint-KAFKA': 'my-cluster-kafka-bootstrap.apps.try.microcks.io',
        'endpoint-MQTT': 'my-mqtt-broker.apps.try.microcks.io',
        'endpoint-WS': 'localhost:8081',
        frequencies: '3,10,30',
      },
      'microcks-hub': {
        'allowed-roles': 'admin,manager,manager-any',
        enabled: 'true',
        endpoint: 'https://hub.microcks.io/api',
      },
      'repository-filter': {
        enabled: 'true',
        'label-key': 'domain',
        'label-label': 'Domain',
        'label-list': 'domain,status',
      },
      'repository-tenancy': {
        'artifact-import-allowed-roles': 'admin,manager,manager-any',
        enabled: 'false',
      },
    },
  ],
})

export type FeaturesConfig = Schema.Schema.Type<typeof FeaturesConfigSchema>

export const HeaderDTOSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Unique distinct name of this Header' }),
  values: Schema.String.annotate({
    description: 'Values for this header (comma separated strings)',
  }),
}).annotate({ description: 'Data Transfert Object for headers of both Requests and Responses' })

export type HeaderDTO = Schema.Schema.Type<typeof HeaderDTOSchema>

export const MetadataSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Annotations of attached object',
    }),
  ),
  createdOn: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Creation date of attached object',
  }),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels put on attached object',
    }),
  ),
  lastUpdate: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Last update of attached object',
  }),
}).annotate({
  description:
    'Commodity object for holding metadata on any entity. This object is inspired by Kubernetes metadata.',
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const SecretRefSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Distinct name of the referenced Secret' }),
  secretId: Schema.String.annotate({ description: 'Unique identifier or referenced Secret' }),
}).annotate({
  description: 'Lightweight reference for an existing Secret',
  jsonSchemaExamples: [
    '{\n    "secretId": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal"\n}',
  ],
})

export type SecretRef = Schema.Schema.Type<typeof SecretRefSchema>

export const ServiceRefSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The Service name' }),
  serviceId: Schema.String.annotate({ description: 'Unique reference of a Service' }),
  version: Schema.String.annotate({ description: 'The Service version' }),
}).annotate({ description: 'Lightweight reference of an existing Service' })

export type ServiceRef = Schema.Schema.Type<typeof ServiceRefSchema>

export const ImportJobSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this ImportJob is active (ie. scheduled for execution)',
    }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation date for this ImportJob' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
    }),
  ),
  frequency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reserved for future usage' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of ImportJob' })),
  lastImportDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date last import was done' }),
  ),
  lastImportError: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message of last import (if any)' }),
  ),
  mainArtifact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag telling if considered as primary or secondary artifact. Default to `true`',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema.annotate({ description: 'Metadata of ImportJob' })),
  name: Schema.String.annotate({ description: 'Unique distinct name of this ImportJob' }),
  repositoryDisableSSLValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to disable SSL certificate verification when checking repository',
    }),
  ),
  repositoryUrl: Schema.String.annotate({
    description: 'URL of mocks and tests repository artifact',
  }),
  secretRef: Schema.optionalKey(
    SecretRefSchema.annotate({
      description: 'Reference of a Secret to used when checking repository',
    }),
  ),
  serviceRefs: Schema.optionalKey(
    Schema.Array(ServiceRefSchema).annotate({
      description: 'References of Services discovered when checking repository',
    }),
  ),
}).annotate({
  description:
    'An ImportJob allow defining a repository artifact to poll for discovering Services and APIs mocks and tests',
})

export type ImportJob = Schema.Schema.Type<typeof ImportJobSchema>

export const KeycloakConfigSchema = Schema.Struct({
  'auth-server-url': Schema.String.annotate({ description: 'SSO Server authentication url' }),
  enabled: Schema.Boolean.annotate({
    description: 'Whether Keycloak authentification and usage is enabled',
  }),
  'public-client': Schema.String.annotate({
    description: 'Name of public-client that can be used for requesting OAuth token',
  }),
  realm: Schema.String.annotate({ description: 'Authentication realm name' }),
  resource: Schema.String.annotate({
    description: 'Name of Keycloak resource/application used on client side',
  }),
  'ssl-required': Schema.Literals(['none', 'external']).annotate({
    description: 'SSL certificates requirements',
  }),
}).annotate({
  description: 'Representation of Keycloak / SSO configuration used by Microcks server',
})

export type KeycloakConfig = Schema.Schema.Type<typeof KeycloakConfigSchema>

export const StringArraySchema = Schema.Array(Schema.String).annotate({
  description: 'A simple array of String',
})

export type StringArray = Schema.Schema.Type<typeof StringArraySchema>

export const LabelsMapSchema = Schema.Record(Schema.String, StringArraySchema).annotate({
  description:
    'A map which keys are already used labels keys and values are already used values for this key',
})

export type LabelsMap = Schema.Schema.Type<typeof LabelsMapSchema>

export const MessageArraySchema = Schema.Array(ExchangeSchema).annotate({
  description: 'Array of Message for Service operations',
})

export type MessageArray = Schema.Schema.Type<typeof MessageArraySchema>

export const ParameterConstraintSchema = Schema.Struct({
  in: Schema.optionalKey(
    Schema.Literals(['path', 'query', 'header']).annotate({ description: 'Parameter location' }),
  ),
  mustMatchRegexp: Schema.optionalKey(
    Schema.String.annotate({
      description: "Whether it's a regular expression matching constraint",
    }),
  ),
  name: Schema.String.annotate({ description: 'Parameter name' }),
  recopy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a recopy constraint" }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a required constraint" }),
  ),
}).annotate({
  description:
    'Companion object for Operation that may be used to express constraints on request parameters',
})

export type ParameterConstraint = Schema.Schema.Type<typeof ParameterConstraintSchema>

export const OperationSchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Record(Schema.String, BindingSchema).annotate({
      description: 'Map of protocol binding details for this operation',
    }),
  ),
  defaultDelay: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Default response time delay for mocks' }),
  ),
  dispatcher: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dispatcher strategy used for mocks' }),
  ),
  dispatcherRules: Schema.optionalKey(
    Schema.String.annotate({ description: 'DispatcherRules used for mocks' }),
  ),
  inputName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of input parameters in case of Xml based Service',
    }),
  ),
  method: Schema.String.annotate({ description: 'Represents transport method' }),
  name: Schema.String.annotate({
    description: 'Unique name of this Operation within Service scope',
  }),
  outputName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of output parameters in case of Xml based Service',
    }),
  ),
  parameterContraints: Schema.optionalKey(
    Schema.Array(ParameterConstraintSchema).annotate({
      description: 'Contraints that may apply to mock invocatino on this operation',
    }),
  ),
  resourcePaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Paths the mocks endpoints are mapped on',
    }),
  ),
}).annotate({ description: 'An Operation of a Service or API' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const OperationHeadersSchema = Schema.Record(
  Schema.String,
  Schema.Array(HeaderDTOSchema),
).annotate({
  description:
    'Specification of additional headers for a Service/API operations. Keys are operation name or "globals" (if header applies to all), values are Header objects DTO.',
})

export type OperationHeaders = Schema.Schema.Type<typeof OperationHeadersSchema>

export const OperationOverrideDTOSchema = Schema.Struct({
  defaultDelay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Default delay in milliseconds to apply to mock responses on this operation',
    }),
  ),
  dispatcher: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of dispatcher to apply for this operation' }),
  ),
  dispatcherRules: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rules of dispatcher for this operation' }),
  ),
  parameterConstraints: Schema.optionalKey(
    Schema.Array(ParameterConstraintSchema).annotate({
      description: 'Constraints that may apply to incoming parameters on this operation',
    }),
  ),
}).annotate({
  description: 'Data Transfer object for grouping the mutable properties of an Operation',
})

export type OperationOverrideDTO = Schema.Schema.Type<typeof OperationOverrideDTOSchema>

export const ResourceTypeSchema = Schema.Literals([
  'WSDL',
  'XSD',
  'JSON_SCHEMA',
  'OPEN_API_SPEC',
  'OPEN_API_SCHEMA',
  'ASYNC_API_SPEC',
  'ASYNC_API_SCHEMA',
  'AVRO_SCHEMA',
  'PROTOBUF_SCHEMA',
  'PROTOBUF_DESCRIPTION',
  'GRAPHQL_SCHEMA',
]).annotate({ description: 'Types of managed resources for Services or APIs' })

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const ResourceSchema = Schema.Struct({
  content: Schema.String.annotate({ description: 'String content of this resource' }),
  id: Schema.String.annotate({ description: 'Uniquer identifier of this Service or API Resource' }),
  name: Schema.String.annotate({
    description: 'Unique name/business identifier for this Service or API resource',
  }),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Relatvie path of this resource regarding main resource',
    }),
  ),
  serviceId: Schema.String.annotate({
    description: 'Unique identifier of the Servoce or API this resource is attached to',
  }),
  sourceArtifact: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short name of the artifact this resource was extracted from',
    }),
  ),
  type: ResourceTypeSchema.annotate({ description: 'Type of this Service or API resource' }),
}).annotate({
  description: 'Resource represents a Service or API artifacts such as specification, contract',
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const SecretSchema = Schema.Struct({
  caCertPem: Schema.optionalKey(Schema.String),
  description: Schema.String.annotate({ description: 'Description of this Secret' }),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of Secret' })),
  name: Schema.String.annotate({ description: 'Unique distinct name of Secret' }),
  password: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  tokenHeader: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'A Secret allows grouping informations on how to access a restricted resource such as a repsoitory URL. Secrets are typically used by ImpoortJobs.',
  jsonSchemaExamples: [
    '{\n    "id": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal",\n    "description": "Gogs internal corporate repository",\n    "username": "team",\n    "password": "team",\n    "caCertPem": "-----BEGIN CERTIFICATE-----\\nMIIC6jCCAdKgAwIBAgIBATANBgkqhkiG9w0BAQsFADAmMSQwIgYDVQQDDBtvcGVu\\nc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIwHhcNMTgwNzE4MTA0ODIyWhcNMjMwNzE3\\nMTA0ODIzWjAmMSQwIgYDVQQDDBtvcGVuc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIw\\nggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCyaP1jlpnm8WpfCSnUa8Qt\\nhdUynOLLgElUtpWoW25wB9tO2ZmEj+fVsTyzEsW8+nfXXfRsBEzPm2ze9uEMTPTB\\nAY0k7DbLZfjmF1lCckUvvh1rR/8hoPuXETjXUuOdtm7gRHTOxLQyH2Qi/q0DYJAn\\nprKyRCLa35pRnykL6v4bHkqFnqDEho63i29XHhm2703moh4YCl1iYa2Rh6D44cjn\\n8lBCq6o7zoZSmc/aBamRkQrfZYcolR8OUtDS4oEB0zMftmea2ycashsLEMB+Cq4r\\n64NI2QM7qOxdTuXsDivHfLl7RTuWEOozGaJXoiPaGU/3d/KnY0gKJ2TC1KXt6Xjn\\nAgMBAAGjIzAhMA4GA1UdDwEB/wQEAwICpDAPBgNVHRMBAf8EBTADAQH/MA0GCSqG\\nSIb3DQEBCwUAA4IBAQCeUmxfUzw0VAFG6HvVYIsfvumiIvsSWmclGIZqNJyfMHFD\\nMy6xzPRNNfWe5aumGTJsuIzuXfDRcdO7KmH1d2/5brkvWpxp6svVrYPvcoXjl4VN\\nQR2mv5Di4KHfiiwvP3eeewjUZj+uREGqX2fcbJPHTPy32Kpb0H8Uy09BklhjC7QP\\ngRAGexPhU1oBL/CoOwbHKcQ6dxs/y1SxzI8gXEtec4z62CroI13iT7U0UjSqFBE4\\nKfrJombfz0d68781Z40ll+8my251ZNfbLBhQ3UHW0JnkBEQkE1aBorUoj2iakYvx\\nA2qZh+8q2b8MwMb2YsQ0dlxKd6c4tN3lmMnO4bnd\\n-----END CERTIFICATE-----"\n}',
  ],
})

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const ServiceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for this Service or API' }),
  ),
  metadata: Schema.optionalKey(MetadataSchema.annotate({ description: 'Metadata of Service' })),
  name: Schema.String.annotate({
    description: 'Distinct name for this Service or API (maybe shared among many versions)',
  }),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({ description: 'Set of Operations for Service or API' }),
  ),
  type: Schema.Literals([
    'REST',
    'SOAP_HTTP',
    'GENERIC_REST',
    'GENERIC_EVENT',
    'EVENT',
    'GRPC',
    'GRAPHQL',
  ]).annotate({ description: 'Service or API Type' }),
  version: Schema.String.annotate({ description: 'Distinct version for a named Service or API' }),
  xmlNS: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Associated Xml Namespace in case of Xml based Service',
    }),
  ),
}).annotate({
  description: 'Represents a Service or API definition as registred into Microcks repository',
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const ServiceViewSchema = Schema.Struct({
  messagesMap: Schema.Record(Schema.String, MessageArraySchema).annotate({
    description:
      'Map of messages for this Service. Keys are operation name, values are array of messages for this operation',
  }),
  service: ServiceSchema.annotate({ description: 'Wrapped service description' }),
}).annotate({ description: 'Aggregate bean for grouping a Service an its messages pairs' })

export type ServiceView = Schema.Schema.Type<typeof ServiceViewSchema>

export const SnapshotUploadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({ description: 'The repository snapshot file' }),
}).annotate({ description: 'Upload of a repository snapshot file' })

export type SnapshotUpload = Schema.Schema.Type<typeof SnapshotUploadSchema>

export const TestStepResultSchema = Schema.StructWithRest(
  Schema.Struct({
    elapsedTime: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Elapsed time in milliseconds since the test step beginning',
      }),
    ),
    eventMessageName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of event this test step is bound to' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Error message that may be associated to this test step',
      }),
    ),
    requestName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of request this test step is bound to' }),
    ),
    success: Schema.Boolean.annotate({ description: 'Flag telling if test case is a success' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['elapsedTome'].every((key) => key in input)))
  .annotate({
    description:
      'TestStepResult is an entity embedded within TestCaseResult. They are created for each request associated with an operation / action of a microservice.',
  })

export type TestStepResult = Schema.Schema.Type<typeof TestStepResultSchema>

export const TestCaseResultSchema = Schema.Struct({
  elapsedTime: Schema.Number.annotate({
    description: 'Elapsed time in milliseconds since the test case beginning',
  }),
  operationName: Schema.String.annotate({
    description: 'Name of operation this test case is bound to',
  }),
  success: Schema.Boolean.annotate({ description: 'Flag telling if test case is a success' }),
  testStepResults: Schema.optionalKey(
    Schema.Array(TestStepResultSchema).annotate({
      description: 'Test steps associated to this test case',
    }),
  ),
}).annotate({
  description:
    'Companion objects for TestResult. Each TestCaseResult correspond to a particuliar service operation / action reference by the operationName field. TestCaseResults owns a collection of TestStepResults (one for every request associated to service operation / action).',
})

export type TestCaseResult = Schema.Schema.Type<typeof TestCaseResultSchema>

export const TestCaseReturnDTOSchema = Schema.Struct({
  operationName: Schema.String.annotate({
    description: 'Name of related operation for this TestCase',
  }),
})

export type TestCaseReturnDTO = Schema.Schema.Type<typeof TestCaseReturnDTOSchema>

export const TrendSchema = Schema.Literals(['DOWN', 'LOW_DOWN', 'STABLE', 'LOW_UP', 'UP']).annotate(
  { description: 'Evolution trend qualifier' },
)

export type Trend = Schema.Schema.Type<typeof TrendSchema>

export const TestConformanceMetricSchema = Schema.Struct({
  aggregationLabelValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of the label used for metrics aggregation (if any)',
    }),
  ),
  currentScore: Schema.Number.annotate({
    description: 'Current test conformance score for the related Service',
  }),
  id: Schema.String.annotate({ description: 'Unique identifier of coverage metric' }),
  lastUpdateDay: Schema.optionalKey(
    Schema.String.annotate({ description: 'The day of latest score update (in yyyyMMdd format)' }),
  ),
  latestScores: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'History of latest scores (key is date with format yyyyMMdd, value is score as double)',
    }),
  ),
  latestTrend: Schema.optionalKey(
    TrendSchema.annotate({ description: 'Evolution trend of currentScore' }),
  ),
  maxPossibleScore: Schema.Number.annotate({
    description: 'Maximum conformance score that can be reached (depends on samples expresiveness)',
  }),
  serviceId: Schema.String.annotate({
    description: 'Unique identifier of the Service this metric is related to',
  }),
}).annotate({
  description:
    'Represents the test conformance metrics (current score, history and evolution trend) of a Service',
})

export type TestConformanceMetric = Schema.Schema.Type<typeof TestConformanceMetricSchema>

export const TestRunnerTypeSchema = Schema.Literals([
  'HTTP',
  'SOAP_HTTP',
  'SOAP_UI',
  'POSTMAN',
  'OPEN_API_SCHEMA',
  'ASYNC_API_SCHEMA',
  'GRPC_PROTOBUF',
  'GRAPHQL_SCHEMA',
]).annotate({
  description: 'Type of test strategy (different strategies are implemented by different runners)',
})

export type TestRunnerType = Schema.Schema.Type<typeof TestRunnerTypeSchema>

export const TestRequestSchema = Schema.Struct({
  filteredOperations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A restriction on service operations to test',
    }),
  ),
  operationHeaders: Schema.optionalKey(
    OperationHeadersSchema.annotate({ description: 'This test operations headers override' }),
  ),
  runnerType: TestRunnerTypeSchema.annotate({ description: 'Runner used for this test' }),
  secretName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of Secret to use for connecting the test endpoint',
    }),
  ),
  serviceId: Schema.String.annotate({ description: 'Unique identifier of service to test' }),
  testEndpoint: Schema.String.annotate({ description: 'Endpoint to test for this service' }),
  timeout: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum time (in milliseconds) to wait for this test ends',
  }),
}).annotate({
  description: 'Test request is a minimalist wrapper for requesting the launch of a new test',
})

export type TestRequest = Schema.Schema.Type<typeof TestRequestSchema>

export const TestResultSchema = Schema.Struct({
  elapsedTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Elapsed time in milliseconds since test beginning' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier of TestResult' }),
  inProgress: Schema.Boolean.annotate({ description: 'Flag telling is test is still in progress' }),
  operationHeaders: Schema.optionalKey(
    OperationHeadersSchema.annotate({ description: 'This test operations headers override' }),
  ),
  runnerType: TestRunnerTypeSchema.annotate({ description: 'Runner used for this test' }),
  secretRef: Schema.optionalKey(
    SecretRefSchema.annotate({
      description: 'The referrence of the Secret used for connecting to test endpoint',
    }),
  ),
  serviceId: Schema.String.annotate({ description: 'Unique identifier of service tested' }),
  success: Schema.Boolean.annotate({ description: 'Flag telling if test is a success' }),
  testCaseResults: Schema.optionalKey(
    Schema.Array(TestCaseResultSchema).annotate({
      description: 'TestCase results associated to this test',
    }),
  ),
  testDate: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Timestamp of creation date of this service' }),
  testNumber: Schema.Number.annotate({
    description: 'Incremental number for tracking number of tests of a service',
  }),
  testedEndpoint: Schema.String.annotate({ description: 'Endpoint used during test' }),
  timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum time (in milliseconds) to wait for this test ends',
    }),
  ),
  version: Schema.Number.annotate({ description: 'Revision number of this test' }),
}).annotate({
  description:
    'Represents the result of a Service or API test run by Microcks. Tests are related to a service and made of multiple test cases corresponding to each operations / actions composing service. Tests are run against a specific endpoint named testedEndpoint. It holds global markers telling if test still ran, is a success, how many times is has taken and so on ...',
})

export type TestResult = Schema.Schema.Type<typeof TestResultSchema>

export const TestResultSummarySchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of TestResult' }),
  serviceId: Schema.String.annotate({ description: 'Unique identifier of service tested' }),
  success: Schema.Boolean.annotate({ description: 'Flag telling if test is a success' }),
  testDate: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Timestamp of creation date of this service' }),
}).annotate({
  description: 'Represents the summary result of a Service or API test run by Microcks. ',
})

export type TestResultSummary = Schema.Schema.Type<typeof TestResultSummarySchema>

export const TestReturnSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Return code for test (0 means Success, 1 means Failure)',
  }),
  elapsedTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Elapsed time in milliseconds' }),
  eventMessage: Schema.optionalKey(
    EventMessageSchema.annotate({ description: 'Event Message received for this test' }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message if any' })),
  request: Schema.optionalKey(
    RequestSchema.annotate({ description: 'Request sent for this test' }),
  ),
  response: Schema.optionalKey(
    ResponseSchema.annotate({ description: 'Response returned for this test' }),
  ),
}).annotate({
  description: 'TestReturn is used for wrapping the return code of a test step execution',
})

export type TestReturn = Schema.Schema.Type<typeof TestReturnSchema>

export const WeightedMetricValueSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Metric name or serie name' }),
  value: Schema.Number.check(Schema.isInt()).annotate({ description: 'The value of this metric' }),
  weight: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Weight of this metric value (typically a percentage)',
  }),
}).annotate({ description: 'Value of a metric with an associated weight' })

export type WeightedMetricValue = Schema.Schema.Type<typeof WeightedMetricValueSchema>

export const JwtBearerSecurityScheme = {
  description: 'JWT Bearer acquired using OAuth 2 Authentication flow or Direct Access Grant',
  flows: {
    clientCredentials: {
      refreshUrl: 'https://keycloak.example.com/realms/microcks/protocol/openid-connect/token',
      scopes: {
        admin: 'Administrator of the Microcks instance',
        manager: 'Services & APIs content manager',
        user: 'Simple authenticated user',
      },
      tokenUrl: 'https://keycloak.example.com/realms/microcks/protocol/openid-connect/token',
    },
  },
  type: 'oauth2',
}

export const ServiceResponseResponse = {
  content: { 'application/json': { schema: Schema.Union([ServiceSchema, ServiceViewSchema]) } },
  description: '',
}

export const postArtifactUploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mainArtifact: Schema.String.check(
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
    }),
  ),
  form: Schema.toStandardSchemaV1(ArtifactUploadSchema),
})

export const getExportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getFeaturesConfigHandler = defineHandler({})

export const postImportHandler = defineHandler({
  form: Schema.toStandardSchemaV1(SnapshotUploadSchema),
})

export const getJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
      size: Schema.optionalKey(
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
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ImportJobSchema)),
})

export const postJobsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportJobSchema),
  response: Schema.toStandardSchemaV1(ImportJobSchema),
})

export const getJobsCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CounterSchema),
})

export const getJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ImportJobSchema),
})

export const postJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ImportJobSchema),
  response: Schema.toStandardSchemaV1(ImportJobSchema),
})

export const deleteJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const putJobsIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ImportJobSchema),
})

export const putJobsIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ImportJobSchema),
})

export const putJobsIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ImportJobSchema),
})

export const getKeycloakConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(KeycloakConfigSchema),
})

export const getMetricsConformanceAggregateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(WeightedMetricValueSchema)),
})

export const getMetricsConformanceServiceServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(TestConformanceMetricSchema),
})

export const getMetricsInvocationsGlobalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ day: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DailyInvocationStatisticSchema),
})

export const getMetricsInvocationsGlobalLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(CounterMapSchema),
})

export const getMetricsInvocationsTopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      day: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(DailyInvocationStatisticSchema)),
})

export const getMetricsInvocationsServiceNameServiceVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceName: Schema.String, serviceVersion: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ day: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DailyInvocationStatisticSchema),
})

export const getMetricsTestsLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(TestResultSummarySchema)),
})

export const getResourcesServiceServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ResourceSchema)),
})

export const getResourcesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ResourceSchema),
})

export const getSecretsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
      size: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(SecretSchema)),
})

export const postSecretsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SecretSchema),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const getSecretsCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CounterSchema),
})

export const getSecretsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const putSecretsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const deleteSecretsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
      size: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const getServicesCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CounterSchema),
})

export const getServicesLabelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LabelsMapSchema),
})

export const getServicesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ queryMap: Schema.Record(Schema.String, Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)),
})

export const getServicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([ServiceSchema, ServiceViewSchema])),
})

export const deleteServicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const putServicesIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(MetadataSchema),
})

export const putServicesIdOperationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ operationName: Schema.String })),
  json: Schema.toStandardSchemaV1(OperationOverrideDTOSchema),
})

export const postTestsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TestRequestSchema),
  response: Schema.toStandardSchemaV1(TestResultSchema),
})

export const getTestsServiceServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TestResultSchema)),
})

export const getTestsServiceServiceIdCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(CounterSchema),
})

export const getTestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TestResultSchema),
})

export const getTestsIdEventsTestCaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, testCaseId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(UnidirectionalEventSchema)),
})

export const getTestsIdMessagesTestCaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, testCaseId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RequestResponsePairSchema)),
})

export const postTestsIdTestCaseResultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(TestCaseReturnDTOSchema),
  response: Schema.toStandardSchemaV1(TestCaseResultSchema),
})

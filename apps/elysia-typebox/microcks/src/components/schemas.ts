import { t } from 'elysia'

export const TestStepResultSchema = t.Object(
  {
    success: t.Boolean({ description: 'Flag telling if test case is a success' }),
    elapsedTime: t.Optional(
      t.Number({ description: 'Elapsed time in milliseconds since the test step beginning' }),
    ),
    requestName: t.Optional(
      t.String({ description: 'Name of request this test step is bound to' }),
    ),
    message: t.Optional(
      t.String({ description: 'Error message that may be associated to this test step' }),
    ),
    eventMessageName: t.Optional(
      t.String({ description: 'Name of event this test step is bound to' }),
    ),
  },
  {
    description:
      'TestStepResult is an entity embedded within TestCaseResult. They are created for each request associated with an operation / action of a microservice.',
  },
)

export const TestCaseResultSchema = t.Object(
  {
    success: t.Boolean({ description: 'Flag telling if test case is a success' }),
    elapsedTime: t.Number({
      description: 'Elapsed time in milliseconds since the test case beginning',
    }),
    operationName: t.String({ description: 'Name of operation this test case is bound to' }),
    testStepResults: t.Optional(
      t.Array(TestStepResultSchema, { description: 'Test steps associated to this test case' }),
    ),
  },
  {
    description:
      'Companion objects for TestResult. Each TestCaseResult correspond to a particuliar service operation / action reference by the operationName field. TestCaseResults owns a collection of TestStepResults (one for every request associated to service operation / action).',
  },
)

export const ServiceRefSchema = t.Object(
  {
    serviceId: t.String({ description: 'Unique reference of a Service' }),
    name: t.String({ description: 'The Service name' }),
    version: t.String({ description: 'The Service version' }),
  },
  { description: 'Lightweight reference of an existing Service' },
)

export const SecretRefSchema = t.Object(
  {
    secretId: t.String({ description: 'Unique identifier or referenced Secret' }),
    name: t.String({ description: 'Distinct name of the referenced Secret' }),
  },
  {
    example: '{\n    "secretId": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal"\n}',
    description: 'Lightweight reference for an existing Secret',
  },
)

export const SecretSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Unique identifier of Secret' })),
    name: t.String({ description: 'Unique distinct name of Secret' }),
    username: t.Optional(t.String()),
    password: t.Optional(t.String()),
    token: t.Optional(t.String()),
    tokenHeader: t.Optional(t.String()),
    caCertPem: t.Optional(t.String()),
    description: t.String({ description: 'Description of this Secret' }),
  },
  {
    example:
      '{\n    "id": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal",\n    "description": "Gogs internal corporate repository",\n    "username": "team",\n    "password": "team",\n    "caCertPem": "-----BEGIN CERTIFICATE-----\\nMIIC6jCCAdKgAwIBAgIBATANBgkqhkiG9w0BAQsFADAmMSQwIgYDVQQDDBtvcGVu\\nc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIwHhcNMTgwNzE4MTA0ODIyWhcNMjMwNzE3\\nMTA0ODIzWjAmMSQwIgYDVQQDDBtvcGVuc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIw\\nggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCyaP1jlpnm8WpfCSnUa8Qt\\nhdUynOLLgElUtpWoW25wB9tO2ZmEj+fVsTyzEsW8+nfXXfRsBEzPm2ze9uEMTPTB\\nAY0k7DbLZfjmF1lCckUvvh1rR/8hoPuXETjXUuOdtm7gRHTOxLQyH2Qi/q0DYJAn\\nprKyRCLa35pRnykL6v4bHkqFnqDEho63i29XHhm2703moh4YCl1iYa2Rh6D44cjn\\n8lBCq6o7zoZSmc/aBamRkQrfZYcolR8OUtDS4oEB0zMftmea2ycashsLEMB+Cq4r\\n64NI2QM7qOxdTuXsDivHfLl7RTuWEOozGaJXoiPaGU/3d/KnY0gKJ2TC1KXt6Xjn\\nAgMBAAGjIzAhMA4GA1UdDwEB/wQEAwICpDAPBgNVHRMBAf8EBTADAQH/MA0GCSqG\\nSIb3DQEBCwUAA4IBAQCeUmxfUzw0VAFG6HvVYIsfvumiIvsSWmclGIZqNJyfMHFD\\nMy6xzPRNNfWe5aumGTJsuIzuXfDRcdO7KmH1d2/5brkvWpxp6svVrYPvcoXjl4VN\\nQR2mv5Di4KHfiiwvP3eeewjUZj+uREGqX2fcbJPHTPy32Kpb0H8Uy09BklhjC7QP\\ngRAGexPhU1oBL/CoOwbHKcQ6dxs/y1SxzI8gXEtec4z62CroI13iT7U0UjSqFBE4\\nKfrJombfz0d68781Z40ll+8my251ZNfbLBhQ3UHW0JnkBEQkE1aBorUoj2iakYvx\\nA2qZh+8q2b8MwMb2YsQ0dlxKd6c4tN3lmMnO4bnd\\n-----END CERTIFICATE-----"\n}',
    description:
      'A Secret allows grouping informations on how to access a restricted resource such as a repsoitory URL. Secrets are typically used by ImpoortJobs.',
  },
)

export const TestCaseReturnDTOSchema = t.Object({
  operationName: t.String({ description: 'Name of related operation for this TestCase' }),
})

export const HeaderSchema = t.Object(
  {
    name: t.String({ description: 'Unique distinct name of this Header' }),
    values: t.Array(t.String(), { description: 'Values for this Header' }),
  },
  { description: 'Transport headers for both Requests and Responses' },
)

export const RequestSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Unique identifier of Request' })),
    name: t.String({ description: 'Unique distinct name of this Request' }),
    content: t.Optional(t.String({ description: 'Body content for this request' })),
    operationId: t.String({ description: 'Identifier of Operation this Request is associated to' }),
    testCaseId: t.Optional(
      t.String({
        description: 'Unique identifier of TestCase this Request is attached (in case of a test)',
      }),
    ),
    headers: t.Optional(t.Array(HeaderSchema, { description: 'Headers for this Request' })),
  },
  { description: 'A mock invocation or test request' },
)

export const ResponseSchema = t.Object(
  {
    operationId: t.String({
      description: 'Identifier of Operation this Response is associated to',
    }),
    content: t.Optional(t.String({ description: 'Body content of this Response' })),
    id: t.Optional(t.String({ description: 'Unique identifier of Response' })),
    name: t.String({ description: 'Unique distinct name of this Response' }),
    testCaseId: t.Optional(
      t.String({
        description: 'Unique identifier of TestCase this Response is attached (in case of a test)',
      }),
    ),
    headers: t.Optional(t.Array(HeaderSchema, { description: 'Headers for this Response' })),
  },
  { description: 'A mock invocation or test response' },
)

export const EventMessageSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier of this message' }),
    mediaType: t.String({ description: 'Content type of message' }),
    name: t.Optional(t.String({ description: 'Unique distinct name of this message' })),
    content: t.Optional(t.String({ description: 'Body content for this message' })),
    operationId: t.Optional(
      t.String({ description: 'Identifier of Operation this message is associated to' }),
    ),
    testCaseId: t.Optional(
      t.String({
        description: 'Unique identifier of TestCase this message is attached (in case of a test)',
      }),
    ),
    headers: t.Optional(t.Array(HeaderSchema, { description: 'Headers for this message' })),
  },
  { description: '' },
)

export const TestReturnSchema = t.Object(
  {
    code: t.Integer({
      maximum: 9007199254740991,
      description: 'Return code for test (0 means Success, 1 means Failure)',
    }),
    elapsedTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Elapsed time in milliseconds',
    }),
    message: t.Optional(t.String({ description: 'Error message if any' })),
    request: t.Optional(RequestSchema),
    response: t.Optional(ResponseSchema),
    eventMessage: t.Optional(EventMessageSchema),
  },
  { description: 'TestReturn is used for wrapping the return code of a test step execution' },
)

export const KeycloakConfigSchema = t.Object(
  {
    realm: t.String({ description: 'Authentication realm name' }),
    'auth-server-url': t.String({ description: 'SSO Server authentication url' }),
    'public-client': t.Boolean({
      description: 'Name of public-client that can be used for requesting OAuth token',
    }),
    'ssl-required': t.UnionEnum(['none', 'external'], {
      description: 'SSL certificates requirements',
      default: undefined,
    }),
    resource: t.String({
      description: 'Name of Keycloak resource/application used on client side',
    }),
    enabled: t.Boolean({ description: 'Whether Keycloak authentification and usage is enabled' }),
  },
  { description: 'Representation of Keycloak / SSO configuration used by Microcks server' },
)

export const AbstractExchangeSchema = t.Object(
  {
    type: t.UnionEnum(['reqRespPair', 'unidirEvent'], {
      description: 'Discriminant type for identifying kind of exchange',
      default: undefined,
    }),
  },
  { description: 'Abstract bean representing a Service or API Exchange.' },
)

export const RequestResponsePairSchema = t.Intersect(
  [t.Object({ request: RequestSchema, response: ResponseSchema }), AbstractExchangeSchema],
  { description: 'Request associated with corresponding Response' },
)

export const ParameterConstraintSchema = t.Object(
  {
    name: t.String({ description: 'Parameter name' }),
    required: t.Optional(t.Boolean({ description: "Whether it's a required constraint" })),
    recopy: t.Optional(t.Boolean({ description: "Whether it's a recopy constraint" })),
    mustMatchRegexp: t.Optional(
      t.String({ description: "Whether it's a regular expression matching constraint" }),
    ),
    in: t.Optional(
      t.UnionEnum(['path', 'query', 'header'], {
        description: 'Parameter location',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Companion object for Operation that may be used to express constraints on request parameters',
  },
)

export const OperationOverrideDTOSchema = t.Object(
  {
    dispatcher: t.Optional(
      t.String({ description: 'Type of dispatcher to apply for this operation' }),
    ),
    dispatcherRules: t.Optional(
      t.String({ description: 'Rules of dispatcher for this operation' }),
    ),
    defaultDelay: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Default delay in milliseconds to apply to mock responses on this operation',
      }),
    ),
    parameterConstraints: t.Optional(
      t.Array(ParameterConstraintSchema, {
        description: 'Constraints that may apply to incoming parameters on this operation',
      }),
    ),
  },
  { description: 'Data Transfer object for grouping the mutable properties of an Operation' },
)

export const MetadataSchema = t.Object(
  {
    createdOn: t.Integer({
      maximum: 9007199254740991,
      description: 'Creation date of attached object',
    }),
    lastUpdate: t.Integer({
      maximum: 9007199254740991,
      description: 'Last update of attached object',
    }),
    annotations: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Annotations of attached object' }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels put on attached object' }),
    ),
  },
  {
    description:
      'Commodity object for holding metadata on any entity. This object is inspired by Kubernetes metadata.',
  },
)

export const StringArraySchema = t.Array(t.String(), { description: 'A simple array of String' })

export const LabelsMapSchema = t.Record(t.String(), StringArraySchema, {
  description:
    'A map which keys are already used labels keys and values are already used values for this key',
})

export const UnidirectionalEventSchema = t.Intersect(
  [t.Object({ eventMessage: EventMessageSchema }), AbstractExchangeSchema],
  { description: 'Representation of an unidirectional exchange as an event message' },
)

export const ExchangeSchema = t.Union([RequestResponsePairSchema, UnidirectionalEventSchema], {
  description:
    'Abstract representation of a Service or API exchange type (request/response, event based, ...)',
})

export const MessageArraySchema = t.Array(ExchangeSchema, {
  description: 'Array of Message for Service operations',
})

export const BindingSchema = t.Object(
  {
    type: t.UnionEnum(['KAFKA', 'MQTT', 'WS', 'AMQP', 'NATS', 'GOOGLEPUBSUB'], {
      description: 'Protocol binding identifier',
      default: undefined,
    }),
    keyType: t.Optional(t.String({ description: 'Type of key for Kafka messages' })),
    destinationType: t.Optional(
      t.String({ description: 'Type of destination for asynchronous messages of this operation' }),
    ),
    destinationName: t.String({
      description: 'Name of destination for asynchronous messages of this operation',
    }),
    qoS: t.Optional(t.String({ description: 'Quality of Service attribute for MQTT binding' })),
    persistent: t.Optional(t.Boolean({ description: 'Persistent attribute for MQTT binding' })),
    method: t.Optional(t.String({ description: 'HTTP method for WebSocket binding' })),
  },
  { description: 'Protocol binding details for asynchronous operations' },
)

export const OperationSchema = t.Object(
  {
    name: t.String({ description: 'Unique name of this Operation within Service scope' }),
    method: t.String({ description: 'Represents transport method' }),
    inputName: t.Optional(
      t.String({ description: 'Name of input parameters in case of Xml based Service' }),
    ),
    outputName: t.Optional(
      t.String({ description: 'Name of output parameters in case of Xml based Service' }),
    ),
    dispatcher: t.Optional(t.String({ description: 'Dispatcher strategy used for mocks' })),
    dispatcherRules: t.Optional(t.String({ description: 'DispatcherRules used for mocks' })),
    defaultDelay: t.Optional(t.Number({ description: 'Default response time delay for mocks' })),
    resourcePaths: t.Optional(
      t.Array(t.String(), { description: 'Paths the mocks endpoints are mapped on' }),
    ),
    parameterContraints: t.Optional(
      t.Array(ParameterConstraintSchema, {
        description: 'Contraints that may apply to mock invocatino on this operation',
      }),
    ),
    bindings: t.Optional(
      t.Record(t.String(), BindingSchema, {
        description: 'Map of protocol binding details for this operation',
      }),
    ),
  },
  { description: 'An Operation of a Service or API' },
)

export const ServiceSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Unique identifier for this Service or API' })),
    name: t.String({
      description: 'Distinct name for this Service or API (maybe shared among many versions)',
    }),
    version: t.String({ description: 'Distinct version for a named Service or API' }),
    type: t.UnionEnum(
      ['REST', 'SOAP_HTTP', 'GENERIC_REST', 'GENERIC_EVENT', 'EVENT', 'GRPC', 'GRAPHQL'],
      { description: 'Service or API Type', default: undefined },
    ),
    operations: t.Optional(
      t.Array(OperationSchema, { description: 'Set of Operations for Service or API' }),
    ),
    xmlNS: t.Optional(
      t.String({ description: 'Associated Xml Namespace in case of Xml based Service' }),
    ),
    metadata: t.Optional(MetadataSchema),
  },
  { description: 'Represents a Service or API definition as registred into Microcks repository' },
)

export const ServiceViewSchema = t.Object(
  {
    service: ServiceSchema,
    messagesMap: t.Record(t.String(), MessageArraySchema, {
      description:
        'Map of messages for this Service. Keys are operation name, values are array of messages for this operation',
    }),
  },
  { description: 'Aggregate bean for grouping a Service an its messages pairs' },
)

export const TestRunnerTypeSchema = t.UnionEnum(
  [
    'HTTP',
    'SOAP_HTTP',
    'SOAP_UI',
    'POSTMAN',
    'OPEN_API_SCHEMA',
    'ASYNC_API_SCHEMA',
    'GRPC_PROTOBUF',
    'GRAPHQL_SCHEMA',
  ],
  {
    description:
      'Type of test strategy (different strategies are implemented by different runners)',
    default: undefined,
  },
)

export const HeaderDTOSchema = t.Object(
  {
    name: t.String({ description: 'Unique distinct name of this Header' }),
    values: t.String({ description: 'Values for this header (comma separated strings)' }),
  },
  { description: 'Data Transfert Object for headers of both Requests and Responses' },
)

export const OperationHeadersSchema = t.Record(t.String(), t.Array(HeaderDTOSchema), {
  description:
    'Specification of additional headers for a Service/API operations. Keys are operation name or "globals" (if header applies to all), values are Header objects DTO.',
})

export const TestRequestSchema = t.Object(
  {
    serviceId: t.String({ description: 'Unique identifier of service to test' }),
    testEndpoint: t.String({ description: 'Endpoint to test for this service' }),
    runnerType: TestRunnerTypeSchema,
    timeout: t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum time (in milliseconds) to wait for this test ends',
    }),
    filteredOperations: t.Optional(
      t.Array(t.String(), { description: 'A restriction on service operations to test' }),
    ),
    operationHeaders: t.Optional(OperationHeadersSchema),
    secretName: t.Optional(
      t.String({ description: 'The name of Secret to use for connecting the test endpoint' }),
    ),
  },
  { description: 'Test request is a minimalist wrapper for requesting the launch of a new test' },
)

export const ResourceTypeSchema = t.UnionEnum(
  [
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
    'POSTMAN_COLLECTION',
  ],
  { description: 'Types of managed resources for Services or APIs', default: undefined },
)

export const ResourceSchema = t.Object(
  {
    id: t.String({ description: 'Uniquer identifier of this Service or API Resource' }),
    name: t.String({
      description: 'Unique name/business identifier for this Service or API resource',
    }),
    content: t.String({ description: 'String content of this resource' }),
    type: ResourceTypeSchema,
    serviceId: t.String({
      description: 'Unique identifier of the Servoce or API this resource is attached to',
    }),
    path: t.Optional(
      t.String({ description: 'Relatvie path of this resource regarding main resource' }),
    ),
    sourceArtifact: t.Optional(
      t.String({ description: 'Short name of the artifact this resource was extracted from' }),
    ),
  },
  { description: 'Resource represents a Service or API artifacts such as specification, contract' },
)

export const ImportJobSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Unique identifier of ImportJob' })),
    name: t.String({ description: 'Unique distinct name of this ImportJob' }),
    repositoryUrl: t.String({ description: 'URL of mocks and tests repository artifact' }),
    repositoryDisableSSLValidation: t.Optional(
      t.Boolean({
        description: 'Whether to disable SSL certificate verification when checking repository',
      }),
    ),
    frequency: t.Optional(t.String({ description: 'Reserved for future usage' })),
    createdDate: t.Optional(t.Date({ description: 'Creation date for this ImportJob' })),
    lastImportDate: t.Optional(t.Date({ description: 'Date last import was done' })),
    lastImportError: t.Optional(t.String({ description: 'Error message of last import (if any)' })),
    active: t.Optional(
      t.Boolean({ description: 'Whether this ImportJob is active (ie. scheduled for execution)' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
      }),
    ),
    serviceRefs: t.Optional(
      t.Array(ServiceRefSchema, {
        description: 'References of Services discovered when checking repository',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    secretRef: t.Optional(SecretRefSchema),
    mainArtifact: t.Optional(
      t.Boolean({
        description:
          'Flag telling if considered as primary or secondary artifact. Default to `true`',
      }),
    ),
  },
  {
    description:
      'An ImportJob allow defining a repository artifact to poll for discovering Services and APIs mocks and tests',
  },
)

export const ArtifactUploadSchema = t.Object(
  { file: t.File({ description: 'The artifact to upload' }) },
  {
    description:
      'Artifact to be imported by Microcks.\nThis structure represents a mime-multipart file upload (as specified here: https://swagger.io/docs/specification/describing-request-body/file-upload/)',
  },
)

export const CounterSchema = t.Object(
  {
    counter: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items in a resource collection',
      }),
    ),
  },
  { example: '{\n    "counter": 12\n}', description: 'A simple Counter type.' },
)

export const FeaturesConfigSchema = t.Object(
  {
    'repository-filter': t.Optional(
      t.Object(
        {
          'label-label': t.Optional(t.String()),
          enabled: t.Optional(t.String()),
          'label-list': t.Optional(t.String()),
          'label-key': t.Optional(t.String()),
        },
        { description: 'Repository filtering feature properties' },
      ),
    ),
    'microcks-hub': t.Optional(
      t.Object(
        {
          'allowed-roles': t.Optional(t.String()),
          endpoint: t.Optional(t.String()),
          enabled: t.Optional(t.String()),
        },
        { description: 'Microcks Hub feature properties' },
      ),
    ),
    'repository-tenancy': t.Optional(
      t.Object(
        {
          enabled: t.Optional(t.String()),
          'artifact-import-allowed-roles': t.Optional(t.String()),
        },
        { description: 'Repository tenancy feature properties' },
      ),
    ),
    'async-api': t.Optional(
      t.Object(
        {
          'default-binding': t.Optional(t.String()),
          'endpoint-MQTT': t.Optional(t.String()),
          'endpoint-WS': t.Optional(t.String()),
          'endpoint-KAFKA': t.Optional(t.String()),
          'endpoint-AMQP': t.Optional(t.String()),
          'endpoint-NATS': t.Optional(t.String()),
          'endpoint-GOOGLEPUBSUB': t.Optional(t.String()),
          enabled: t.Optional(t.String()),
          frequencies: t.Optional(t.String()),
        },
        { description: 'Asynchronous feature properties' },
      ),
    ),
  },
  {
    example: {
      'repository-filter': {
        'label-label': 'Domain',
        enabled: 'true',
        'label-list': 'domain,status',
        'label-key': 'domain',
      },
      'microcks-hub': {
        'allowed-roles': 'admin,manager,manager-any',
        endpoint: 'https://hub.microcks.io/api',
        enabled: 'true',
      },
      'repository-tenancy': {
        enabled: 'false',
        'artifact-import-allowed-roles': 'admin,manager,manager-any',
      },
      'async-api': {
        'default-binding': 'KAFKA',
        'endpoint-MQTT': 'my-mqtt-broker.apps.try.microcks.io',
        'endpoint-WS': 'localhost:8081',
        'endpoint-KAFKA': 'my-cluster-kafka-bootstrap.apps.try.microcks.io',
        enabled: 'false',
        frequencies: '3,10,30',
      },
    },
    title: 'Root Type for FeaturesConfig',
    description: 'Representation of optional features configuration used by Microcks server',
  },
)

export const SnapshotUploadSchema = t.Object(
  { file: t.File({ description: 'The repository snapshot file' }) },
  { description: 'Upload of a repository snapshot file' },
)

export const TrendSchema = t.UnionEnum(['DOWN', 'LOW_DOWN', 'STABLE', 'LOW_UP', 'UP'], {
  description: 'Evolution trend qualifier',
  default: undefined,
})

export const WeightedMetricValueSchema = t.Object(
  {
    name: t.String({ description: 'Metric name or serie name' }),
    weight: t.Integer({
      maximum: 9007199254740991,
      description: 'Weight of this metric value (typically a percentage)',
    }),
    value: t.Integer({ maximum: 9007199254740991, description: 'The value of this metric' }),
  },
  { description: 'Value of a metric with an associated weight' },
)

export const DailyInvocationStatisticSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier of this statistic object' }),
    day: t.String({
      description: 'The day (formatted as yyyyMMdd string) represented by this statistic',
    }),
    serviceName: t.String({ description: 'The name of the service this statistic is related to' }),
    serviceVersion: t.String({
      description: 'The version of the service this statistic is related to',
    }),
    dailyCount: t.Number({ description: 'The number of service mock invocations on this day' }),
    hourlyCount: t.Optional(
      t.Object(
        {},
        {
          description:
            'The number of service mock invocations per hour of the day (keys range from 0 to 23)',
        },
      ),
    ),
    minuteCount: t.Optional(
      t.Object(
        {},
        {
          description:
            'The number of service mock invocations per minute of the day (keys range from 0 to 1439)',
        },
      ),
    ),
  },
  { description: 'The daily statistic of a service mock invocations' },
)

export const TestConformanceMetricSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier of coverage metric' }),
    serviceId: t.String({
      description: 'Unique identifier of the Service this metric is related to',
    }),
    aggregationLabelValue: t.Optional(
      t.String({ description: 'Value of the label used for metrics aggregation (if any)' }),
    ),
    maxPossibleScore: t.Number({
      format: 'double',
      description:
        'Maximum conformance score that can be reached (depends on samples expresiveness)',
    }),
    currentScore: t.Number({
      format: 'double',
      description: 'Current test conformance score for the related Service',
    }),
    lastUpdateDay: t.Optional(
      t.String({ description: 'The day of latest score update (in yyyyMMdd format)' }),
    ),
    latestTrend: t.Optional(TrendSchema),
    latestScores: t.Optional(
      t.Record(t.String(), t.Number(), {
        description:
          'History of latest scores (key is date with format yyyyMMdd, value is score as double)',
      }),
    ),
  },
  {
    description:
      'Represents the test conformance metrics (current score, history and evolution trend) of a Service',
  },
)

export const CounterMapSchema = t.Record(t.String(), t.Number(), {
  description: 'A generic map of counter',
})

export const TestResultSummarySchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier of TestResult' }),
    testDate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Timestamp of creation date of this service',
    }),
    serviceId: t.String({ description: 'Unique identifier of service tested' }),
    success: t.Boolean({ description: 'Flag telling if test is a success' }),
  },
  { description: 'Represents the summary result of a Service or API test run by Microcks. ' },
)

export const TestResultSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier of TestResult' }),
    version: t.Number({ description: 'Revision number of this test' }),
    testNumber: t.Number({
      description: 'Incremental number for tracking number of tests of a service',
    }),
    testDate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Timestamp of creation date of this service',
    }),
    testedEndpoint: t.String({ description: 'Endpoint used during test' }),
    serviceId: t.String({ description: 'Unique identifier of service tested' }),
    elapsedTime: t.Optional(
      t.Number({ description: 'Elapsed time in milliseconds since test beginning' }),
    ),
    success: t.Boolean({ description: 'Flag telling if test is a success' }),
    inProgress: t.Boolean({ description: 'Flag telling is test is still in progress' }),
    runnerType: TestRunnerTypeSchema,
    testCaseResults: t.Optional(
      t.Array(TestCaseResultSchema, { description: 'TestCase results associated to this test' }),
    ),
    secretRef: t.Optional(SecretRefSchema),
    operationHeaders: t.Optional(OperationHeadersSchema),
    timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum time (in milliseconds) to wait for this test ends',
      }),
    ),
  },
  {
    description:
      'Represents the result of a Service or API test run by Microcks. Tests are related to a service and made of multiple test cases corresponding to each operations / actions composing service. Tests are run against a specific endpoint named testedEndpoint. It holds global markers telling if test still ran, is a success, how many times is has taken and so on ...',
  },
)

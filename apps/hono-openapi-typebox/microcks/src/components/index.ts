import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const TestStepResultSchema = Type.Object(
  {
    success: Type.Boolean({ description: 'Flag telling if test case is a success' }),
    elapsedTime: Type.Optional(
      Type.Number({ description: 'Elapsed time in milliseconds since the test step beginning' }),
    ),
    requestName: Type.Optional(
      Type.String({ description: 'Name of request this test step is bound to' }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error message that may be associated to this test step' }),
    ),
    eventMessageName: Type.Optional(
      Type.String({ description: 'Name of event this test step is bound to' }),
    ),
    elapsedTome: Type.Unknown(),
  },
  {
    ref: 'TestStepResult',
    description:
      'TestStepResult is an entity embedded within TestCaseResult. They are created for each request associated with an operation / action of a microservice.',
  },
)

export type TestStepResult = Static<typeof TestStepResultSchema>

export const TestCaseResultSchema = Type.Object(
  {
    success: Type.Boolean({ description: 'Flag telling if test case is a success' }),
    elapsedTime: Type.Number({
      description: 'Elapsed time in milliseconds since the test case beginning',
    }),
    operationName: Type.String({ description: 'Name of operation this test case is bound to' }),
    testStepResults: Type.Optional(
      Type.Array(TestStepResultSchema, { description: 'Test steps associated to this test case' }),
    ),
  },
  {
    ref: 'TestCaseResult',
    description:
      'Companion objects for TestResult. Each TestCaseResult correspond to a particuliar service operation / action reference by the operationName field. TestCaseResults owns a collection of TestStepResults (one for every request associated to service operation / action).',
  },
)

export type TestCaseResult = Static<typeof TestCaseResultSchema>

export const ServiceRefSchema = Type.Object(
  {
    serviceId: Type.String({ description: 'Unique reference of a Service' }),
    name: Type.String({ description: 'The Service name' }),
    version: Type.String({ description: 'The Service version' }),
  },
  { ref: 'ServiceRef', description: 'Lightweight reference of an existing Service' },
)

export type ServiceRef = Static<typeof ServiceRefSchema>

export const SecretRefSchema = Type.Object(
  {
    secretId: Type.String({ description: 'Unique identifier or referenced Secret' }),
    name: Type.String({ description: 'Distinct name of the referenced Secret' }),
  },
  {
    ref: 'SecretRef',
    description: 'Lightweight reference for an existing Secret',
    examples: ['{\n    "secretId": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal"\n}'],
  },
)

export type SecretRef = Static<typeof SecretRefSchema>

export const SecretSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of Secret' })),
    name: Type.String({ description: 'Unique distinct name of Secret' }),
    username: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    tokenHeader: Type.Optional(Type.String()),
    caCertPem: Type.Optional(Type.String()),
    description: Type.String({ description: 'Description of this Secret' }),
  },
  {
    ref: 'Secret',
    description:
      'A Secret allows grouping informations on how to access a restricted resource such as a repsoitory URL. Secrets are typically used by ImpoortJobs.',
    examples: [
      '{\n    "id": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal",\n    "description": "Gogs internal corporate repository",\n    "username": "team",\n    "password": "team",\n    "caCertPem": "-----BEGIN CERTIFICATE-----\\nMIIC6jCCAdKgAwIBAgIBATANBgkqhkiG9w0BAQsFADAmMSQwIgYDVQQDDBtvcGVu\\nc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIwHhcNMTgwNzE4MTA0ODIyWhcNMjMwNzE3\\nMTA0ODIzWjAmMSQwIgYDVQQDDBtvcGVuc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIw\\nggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCyaP1jlpnm8WpfCSnUa8Qt\\nhdUynOLLgElUtpWoW25wB9tO2ZmEj+fVsTyzEsW8+nfXXfRsBEzPm2ze9uEMTPTB\\nAY0k7DbLZfjmF1lCckUvvh1rR/8hoPuXETjXUuOdtm7gRHTOxLQyH2Qi/q0DYJAn\\nprKyRCLa35pRnykL6v4bHkqFnqDEho63i29XHhm2703moh4YCl1iYa2Rh6D44cjn\\n8lBCq6o7zoZSmc/aBamRkQrfZYcolR8OUtDS4oEB0zMftmea2ycashsLEMB+Cq4r\\n64NI2QM7qOxdTuXsDivHfLl7RTuWEOozGaJXoiPaGU/3d/KnY0gKJ2TC1KXt6Xjn\\nAgMBAAGjIzAhMA4GA1UdDwEB/wQEAwICpDAPBgNVHRMBAf8EBTADAQH/MA0GCSqG\\nSIb3DQEBCwUAA4IBAQCeUmxfUzw0VAFG6HvVYIsfvumiIvsSWmclGIZqNJyfMHFD\\nMy6xzPRNNfWe5aumGTJsuIzuXfDRcdO7KmH1d2/5brkvWpxp6svVrYPvcoXjl4VN\\nQR2mv5Di4KHfiiwvP3eeewjUZj+uREGqX2fcbJPHTPy32Kpb0H8Uy09BklhjC7QP\\ngRAGexPhU1oBL/CoOwbHKcQ6dxs/y1SxzI8gXEtec4z62CroI13iT7U0UjSqFBE4\\nKfrJombfz0d68781Z40ll+8my251ZNfbLBhQ3UHW0JnkBEQkE1aBorUoj2iakYvx\\nA2qZh+8q2b8MwMb2YsQ0dlxKd6c4tN3lmMnO4bnd\\n-----END CERTIFICATE-----"\n}',
    ],
  },
)

export type Secret = Static<typeof SecretSchema>

export const TestCaseReturnDTOSchema = Type.Object(
  { operationName: Type.String({ description: 'Name of related operation for this TestCase' }) },
  { ref: 'TestCaseReturnDTO' },
)

export type TestCaseReturnDTO = Static<typeof TestCaseReturnDTOSchema>

export const HeaderSchema = Type.Object(
  {
    name: Type.String({ description: 'Unique distinct name of this Header' }),
    values: Type.Array(Type.String(), { description: 'Values for this Header' }),
  },
  { ref: 'Header', description: 'Transport headers for both Requests and Responses' },
)

export type Header = Static<typeof HeaderSchema>

export const RequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of Request' })),
    name: Type.String({ description: 'Unique distinct name of this Request' }),
    content: Type.Optional(Type.String({ description: 'Body content for this request' })),
    operationId: Type.String({
      description: 'Identifier of Operation this Request is associated to',
    }),
    testCaseId: Type.Optional(
      Type.String({
        description: 'Unique identifier of TestCase this Request is attached (in case of a test)',
      }),
    ),
    headers: Type.Optional(Type.Array(HeaderSchema, { description: 'Headers for this Request' })),
  },
  { ref: 'Request', description: 'A mock invocation or test request' },
)

export type Request = Static<typeof RequestSchema>

export const ResponseSchema = Type.Object(
  {
    operationId: Type.String({
      description: 'Identifier of Operation this Response is associated to',
    }),
    content: Type.Optional(Type.String({ description: 'Body content of this Response' })),
    id: Type.Optional(Type.String({ description: 'Unique identifier of Response' })),
    name: Type.String({ description: 'Unique distinct name of this Response' }),
    testCaseId: Type.Optional(
      Type.String({
        description: 'Unique identifier of TestCase this Response is attached (in case of a test)',
      }),
    ),
    headers: Type.Optional(Type.Array(HeaderSchema, { description: 'Headers for this Response' })),
  },
  { ref: 'Response', description: 'A mock invocation or test response' },
)

export type Response = Static<typeof ResponseSchema>

export const EventMessageSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of this message' }),
    mediaType: Type.String({ description: 'Content type of message' }),
    name: Type.Optional(Type.String({ description: 'Unique distinct name of this message' })),
    content: Type.Optional(Type.String({ description: 'Body content for this message' })),
    operationId: Type.Optional(
      Type.String({ description: 'Identifier of Operation this message is associated to' }),
    ),
    testCaseId: Type.Optional(
      Type.String({
        description: 'Unique identifier of TestCase this message is attached (in case of a test)',
      }),
    ),
    headers: Type.Optional(Type.Array(HeaderSchema, { description: 'Headers for this message' })),
  },
  { ref: 'EventMessage', description: '' },
)

export type EventMessage = Static<typeof EventMessageSchema>

export const TestReturnSchema = Type.Object(
  {
    code: Type.Integer({ description: 'Return code for test (0 means Success, 1 means Failure)' }),
    elapsedTime: Type.Integer({ description: 'Elapsed time in milliseconds' }),
    message: Type.Optional(Type.String({ description: 'Error message if any' })),
    request: Type.Optional(RequestSchema),
    response: Type.Optional(ResponseSchema),
    eventMessage: Type.Optional(EventMessageSchema),
  },
  {
    ref: 'TestReturn',
    description: 'TestReturn is used for wrapping the return code of a test step execution',
  },
)

export type TestReturn = Static<typeof TestReturnSchema>

export const KeycloakConfigSchema = Type.Object(
  {
    realm: Type.String({ description: 'Authentication realm name' }),
    'auth-server-url': Type.String({ description: 'SSO Server authentication url' }),
    'public-client': Type.Boolean({
      description: 'Name of public-client that can be used for requesting OAuth token',
    }),
    'ssl-required': Type.Union([Type.Literal('none'), Type.Literal('external')], {
      description: 'SSL certificates requirements',
    }),
    resource: Type.String({
      description: 'Name of Keycloak resource/application used on client side',
    }),
    enabled: Type.Boolean({
      description: 'Whether Keycloak authentification and usage is enabled',
    }),
  },
  {
    ref: 'KeycloakConfig',
    description: 'Representation of Keycloak / SSO configuration used by Microcks server',
  },
)

export type KeycloakConfig = Static<typeof KeycloakConfigSchema>

export const AbstractExchangeSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('reqRespPair'), Type.Literal('unidirEvent')], {
      description: 'Discriminant type for identifying kind of exchange',
    }),
  },
  { ref: 'AbstractExchange', description: 'Abstract bean representing a Service or API Exchange.' },
)

export type AbstractExchange = Static<typeof AbstractExchangeSchema>

export const RequestResponsePairSchema = Type.Intersect(
  [Type.Object({ request: RequestSchema, response: ResponseSchema }), AbstractExchangeSchema],
  { ref: 'RequestResponsePair', description: 'Request associated with corresponding Response' },
)

export type RequestResponsePair = Static<typeof RequestResponsePairSchema>

export const ParameterConstraintSchema = Type.Object(
  {
    name: Type.String({ description: 'Parameter name' }),
    required: Type.Optional(Type.Boolean({ description: "Whether it's a required constraint" })),
    recopy: Type.Optional(Type.Boolean({ description: "Whether it's a recopy constraint" })),
    mustMatchRegexp: Type.Optional(
      Type.String({ description: "Whether it's a regular expression matching constraint" }),
    ),
    in: Type.Optional(
      Type.Union([Type.Literal('path'), Type.Literal('query'), Type.Literal('header')], {
        description: 'Parameter location',
      }),
    ),
  },
  {
    ref: 'ParameterConstraint',
    description:
      'Companion object for Operation that may be used to express constraints on request parameters',
  },
)

export type ParameterConstraint = Static<typeof ParameterConstraintSchema>

export const OperationOverrideDTOSchema = Type.Object(
  {
    dispatcher: Type.Optional(
      Type.String({ description: 'Type of dispatcher to apply for this operation' }),
    ),
    dispatcherRules: Type.Optional(
      Type.String({ description: 'Rules of dispatcher for this operation' }),
    ),
    defaultDelay: Type.Optional(
      Type.Integer({
        description: 'Default delay in milliseconds to apply to mock responses on this operation',
      }),
    ),
    parameterConstraints: Type.Optional(
      Type.Array(ParameterConstraintSchema, {
        description: 'Constraints that may apply to incoming parameters on this operation',
      }),
    ),
  },
  {
    ref: 'OperationOverrideDTO',
    description: 'Data Transfer object for grouping the mutable properties of an Operation',
  },
)

export type OperationOverrideDTO = Static<typeof OperationOverrideDTOSchema>

export const MetadataSchema = Type.Object(
  {
    createdOn: Type.Integer({ description: 'Creation date of attached object' }),
    lastUpdate: Type.Integer({ description: 'Last update of attached object' }),
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Annotations of attached object' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels put on attached object' }),
    ),
  },
  {
    ref: 'Metadata',
    description:
      'Commodity object for holding metadata on any entity. This object is inspired by Kubernetes metadata.',
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const StringArraySchema = Type.Array(Type.String(), {
  ref: 'StringArray',
  description: 'A simple array of String',
})

export type StringArray = Static<typeof StringArraySchema>

export const LabelsMapSchema = Type.Record(Type.String(), StringArraySchema, {
  ref: 'LabelsMap',
  description:
    'A map which keys are already used labels keys and values are already used values for this key',
})

export type LabelsMap = Static<typeof LabelsMapSchema>

export const UnidirectionalEventSchema = Type.Intersect(
  [Type.Object({ eventMessage: EventMessageSchema }), AbstractExchangeSchema],
  {
    ref: 'UnidirectionalEvent',
    description: 'Representation of an unidirectional exchange as an event message',
  },
)

export type UnidirectionalEvent = Static<typeof UnidirectionalEventSchema>

export const ExchangeSchema = Type.Union(
  [
    Type.Intersect([RequestResponsePairSchema, Type.Object({ type: Type.Literal('reqRespPair') })]),
    Type.Intersect([UnidirectionalEventSchema, Type.Object({ type: Type.Literal('unidirEvent') })]),
  ],
  {
    ref: 'Exchange',
    description:
      'Abstract representation of a Service or API exchange type (request/response, event based, ...)',
  },
)

export type Exchange = Static<typeof ExchangeSchema>

export const MessageArraySchema = Type.Array(ExchangeSchema, {
  ref: 'MessageArray',
  description: 'Array of Message for Service operations',
})

export type MessageArray = Static<typeof MessageArraySchema>

export const BindingSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('KAFKA'),
        Type.Literal('MQTT'),
        Type.Literal('WS'),
        Type.Literal('AMQP'),
        Type.Literal('NATS'),
        Type.Literal('GOOGLEPUBSUB'),
      ],
      { description: 'Protocol binding identifier' },
    ),
    keyType: Type.Optional(Type.String({ description: 'Type of key for Kafka messages' })),
    destinationType: Type.Optional(
      Type.String({
        description: 'Type of destination for asynchronous messages of this operation',
      }),
    ),
    destinationName: Type.String({
      description: 'Name of destination for asynchronous messages of this operation',
    }),
    qoS: Type.Optional(
      Type.String({ description: 'Quality of Service attribute for MQTT binding' }),
    ),
    persistent: Type.Optional(
      Type.Boolean({ description: 'Persistent attribute for MQTT binding' }),
    ),
    method: Type.Optional(Type.String({ description: 'HTTP method for WebSocket binding' })),
  },
  { ref: 'Binding', description: 'Protocol binding details for asynchronous operations' },
)

export type Binding = Static<typeof BindingSchema>

export const OperationSchema = Type.Object(
  {
    name: Type.String({ description: 'Unique name of this Operation within Service scope' }),
    method: Type.String({ description: 'Represents transport method' }),
    inputName: Type.Optional(
      Type.String({ description: 'Name of input parameters in case of Xml based Service' }),
    ),
    outputName: Type.Optional(
      Type.String({ description: 'Name of output parameters in case of Xml based Service' }),
    ),
    dispatcher: Type.Optional(Type.String({ description: 'Dispatcher strategy used for mocks' })),
    dispatcherRules: Type.Optional(Type.String({ description: 'DispatcherRules used for mocks' })),
    defaultDelay: Type.Optional(
      Type.Number({ description: 'Default response time delay for mocks' }),
    ),
    resourcePaths: Type.Optional(
      Type.Array(Type.String(), { description: 'Paths the mocks endpoints are mapped on' }),
    ),
    parameterContraints: Type.Optional(
      Type.Array(ParameterConstraintSchema, {
        description: 'Contraints that may apply to mock invocatino on this operation',
      }),
    ),
    bindings: Type.Optional(
      Type.Record(Type.String(), BindingSchema, {
        description: 'Map of protocol binding details for this operation',
      }),
    ),
  },
  { ref: 'Operation', description: 'An Operation of a Service or API' },
)

export type Operation = Static<typeof OperationSchema>

export const ServiceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier for this Service or API' })),
    name: Type.String({
      description: 'Distinct name for this Service or API (maybe shared among many versions)',
    }),
    version: Type.String({ description: 'Distinct version for a named Service or API' }),
    type: Type.Union(
      [
        Type.Literal('REST'),
        Type.Literal('SOAP_HTTP'),
        Type.Literal('GENERIC_REST'),
        Type.Literal('GENERIC_EVENT'),
        Type.Literal('EVENT'),
        Type.Literal('GRPC'),
        Type.Literal('GRAPHQL'),
      ],
      { description: 'Service or API Type' },
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, { description: 'Set of Operations for Service or API' }),
    ),
    xmlNS: Type.Optional(
      Type.String({ description: 'Associated Xml Namespace in case of Xml based Service' }),
    ),
    metadata: Type.Optional(MetadataSchema),
  },
  {
    ref: 'Service',
    description: 'Represents a Service or API definition as registred into Microcks repository',
  },
)

export type Service = Static<typeof ServiceSchema>

export const ServiceViewSchema = Type.Object(
  {
    service: ServiceSchema,
    messagesMap: Type.Record(Type.String(), MessageArraySchema, {
      description:
        'Map of messages for this Service. Keys are operation name, values are array of messages for this operation',
    }),
  },
  {
    ref: 'ServiceView',
    description: 'Aggregate bean for grouping a Service an its messages pairs',
  },
)

export type ServiceView = Static<typeof ServiceViewSchema>

export const TestRunnerTypeSchema = Type.Union(
  [
    Type.Literal('HTTP'),
    Type.Literal('SOAP_HTTP'),
    Type.Literal('SOAP_UI'),
    Type.Literal('POSTMAN'),
    Type.Literal('OPEN_API_SCHEMA'),
    Type.Literal('ASYNC_API_SCHEMA'),
    Type.Literal('GRPC_PROTOBUF'),
    Type.Literal('GRAPHQL_SCHEMA'),
  ],
  {
    ref: 'TestRunnerType',
    description:
      'Type of test strategy (different strategies are implemented by different runners)',
  },
)

export type TestRunnerType = Static<typeof TestRunnerTypeSchema>

export const HeaderDTOSchema = Type.Object(
  {
    name: Type.String({ description: 'Unique distinct name of this Header' }),
    values: Type.String({ description: 'Values for this header (comma separated strings)' }),
  },
  {
    ref: 'HeaderDTO',
    description: 'Data Transfert Object for headers of both Requests and Responses',
  },
)

export type HeaderDTO = Static<typeof HeaderDTOSchema>

export const OperationHeadersSchema = Type.Record(Type.String(), Type.Array(HeaderDTOSchema), {
  ref: 'OperationHeaders',
  description:
    'Specification of additional headers for a Service/API operations. Keys are operation name or "globals" (if header applies to all), values are Header objects DTO.',
})

export type OperationHeaders = Static<typeof OperationHeadersSchema>

export const TestRequestSchema = Type.Object(
  {
    serviceId: Type.String({ description: 'Unique identifier of service to test' }),
    testEndpoint: Type.String({ description: 'Endpoint to test for this service' }),
    runnerType: TestRunnerTypeSchema,
    timeout: Type.Integer({
      description: 'The maximum time (in milliseconds) to wait for this test ends',
    }),
    filteredOperations: Type.Optional(
      Type.Array(Type.String(), { description: 'A restriction on service operations to test' }),
    ),
    operationHeaders: Type.Optional(OperationHeadersSchema),
    secretName: Type.Optional(
      Type.String({ description: 'The name of Secret to use for connecting the test endpoint' }),
    ),
  },
  {
    ref: 'TestRequest',
    description: 'Test request is a minimalist wrapper for requesting the launch of a new test',
  },
)

export type TestRequest = Static<typeof TestRequestSchema>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('WSDL'),
    Type.Literal('XSD'),
    Type.Literal('JSON_SCHEMA'),
    Type.Literal('OPEN_API_SPEC'),
    Type.Literal('OPEN_API_SCHEMA'),
    Type.Literal('ASYNC_API_SPEC'),
    Type.Literal('ASYNC_API_SCHEMA'),
    Type.Literal('AVRO_SCHEMA'),
    Type.Literal('PROTOBUF_SCHEMA'),
    Type.Literal('PROTOBUF_DESCRIPTION'),
    Type.Literal('GRAPHQL_SCHEMA'),
    Type.Literal('POSTMAN_COLLECTION'),
  ],
  { ref: 'ResourceType', description: 'Types of managed resources for Services or APIs' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceSchema = Type.Object(
  {
    id: Type.String({ description: 'Uniquer identifier of this Service or API Resource' }),
    name: Type.String({
      description: 'Unique name/business identifier for this Service or API resource',
    }),
    content: Type.String({ description: 'String content of this resource' }),
    type: ResourceTypeSchema,
    serviceId: Type.String({
      description: 'Unique identifier of the Servoce or API this resource is attached to',
    }),
    path: Type.Optional(
      Type.String({ description: 'Relatvie path of this resource regarding main resource' }),
    ),
    sourceArtifact: Type.Optional(
      Type.String({ description: 'Short name of the artifact this resource was extracted from' }),
    ),
  },
  {
    ref: 'Resource',
    description: 'Resource represents a Service or API artifacts such as specification, contract',
  },
)

export type Resource = Static<typeof ResourceSchema>

export const ImportJobSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of ImportJob' })),
    name: Type.String({ description: 'Unique distinct name of this ImportJob' }),
    repositoryUrl: Type.String({ description: 'URL of mocks and tests repository artifact' }),
    repositoryDisableSSLValidation: Type.Optional(
      Type.Boolean({
        description: 'Whether to disable SSL certificate verification when checking repository',
      }),
    ),
    frequency: Type.Optional(Type.String({ description: 'Reserved for future usage' })),
    createdDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Creation date for this ImportJob' }),
    ),
    lastImportDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date last import was done' }),
    ),
    lastImportError: Type.Optional(
      Type.String({ description: 'Error message of last import (if any)' }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description: 'Whether this ImportJob is active (ie. scheduled for execution)',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
      }),
    ),
    serviceRefs: Type.Optional(
      Type.Array(ServiceRefSchema, {
        description: 'References of Services discovered when checking repository',
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    secretRef: Type.Optional(SecretRefSchema),
    mainArtifact: Type.Optional(
      Type.Boolean({
        description:
          'Flag telling if considered as primary or secondary artifact. Default to `true`',
      }),
    ),
  },
  {
    ref: 'ImportJob',
    description:
      'An ImportJob allow defining a repository artifact to poll for discovering Services and APIs mocks and tests',
  },
)

export type ImportJob = Static<typeof ImportJobSchema>

export const ArtifactUploadSchema = Type.Object(
  { file: Type.String({ description: 'The artifact to upload' }) },
  {
    ref: 'ArtifactUpload',
    description:
      'Artifact to be imported by Microcks.\nThis structure represents a mime-multipart file upload (as specified here: https://swagger.io/docs/specification/describing-request-body/file-upload/)',
  },
)

export type ArtifactUpload = Static<typeof ArtifactUploadSchema>

export const CounterSchema = Type.Object(
  {
    counter: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items in a resource collection',
      }),
    ),
  },
  { ref: 'Counter', description: 'A simple Counter type.', examples: ['{\n    "counter": 12\n}'] },
)

export type Counter = Static<typeof CounterSchema>

export const FeaturesConfigSchema = Type.Object(
  {
    'repository-filter': Type.Optional(
      Type.Object(
        {
          'label-label': Type.Optional(Type.String()),
          enabled: Type.Optional(Type.String()),
          'label-list': Type.Optional(Type.String()),
          'label-key': Type.Optional(Type.String()),
        },
        { description: 'Repository filtering feature properties' },
      ),
    ),
    'microcks-hub': Type.Optional(
      Type.Object(
        {
          'allowed-roles': Type.Optional(Type.String()),
          endpoint: Type.Optional(Type.String()),
          enabled: Type.Optional(Type.String()),
        },
        { description: 'Microcks Hub feature properties' },
      ),
    ),
    'repository-tenancy': Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(Type.String()),
          'artifact-import-allowed-roles': Type.Optional(Type.String()),
        },
        { description: 'Repository tenancy feature properties' },
      ),
    ),
    'async-api': Type.Optional(
      Type.Object(
        {
          'default-binding': Type.Optional(Type.String()),
          'endpoint-MQTT': Type.Optional(Type.String()),
          'endpoint-WS': Type.Optional(Type.String()),
          'endpoint-KAFKA': Type.Optional(Type.String()),
          'endpoint-AMQP': Type.Optional(Type.String()),
          'endpoint-NATS': Type.Optional(Type.String()),
          'endpoint-GOOGLEPUBSUB': Type.Optional(Type.String()),
          enabled: Type.Optional(Type.String()),
          frequencies: Type.Optional(Type.String()),
        },
        { description: 'Asynchronous feature properties' },
      ),
    ),
  },
  {
    ref: 'FeaturesConfig',
    description: 'Representation of optional features configuration used by Microcks server',
    examples: [
      {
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
    ],
  },
)

export type FeaturesConfig = Static<typeof FeaturesConfigSchema>

export const SnapshotUploadSchema = Type.Object(
  { file: Type.String({ description: 'The repository snapshot file' }) },
  { ref: 'SnapshotUpload', description: 'Upload of a repository snapshot file' },
)

export type SnapshotUpload = Static<typeof SnapshotUploadSchema>

export const TrendSchema = Type.Union(
  [
    Type.Literal('DOWN'),
    Type.Literal('LOW_DOWN'),
    Type.Literal('STABLE'),
    Type.Literal('LOW_UP'),
    Type.Literal('UP'),
  ],
  { ref: 'Trend', description: 'Evolution trend qualifier' },
)

export type Trend = Static<typeof TrendSchema>

export const WeightedMetricValueSchema = Type.Object(
  {
    name: Type.String({ description: 'Metric name or serie name' }),
    weight: Type.Integer({ description: 'Weight of this metric value (typically a percentage)' }),
    value: Type.Integer({ description: 'The value of this metric' }),
  },
  { ref: 'WeightedMetricValue', description: 'Value of a metric with an associated weight' },
)

export type WeightedMetricValue = Static<typeof WeightedMetricValueSchema>

export const DailyInvocationStatisticSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of this statistic object' }),
    day: Type.String({
      description: 'The day (formatted as yyyyMMdd string) represented by this statistic',
    }),
    serviceName: Type.String({
      description: 'The name of the service this statistic is related to',
    }),
    serviceVersion: Type.String({
      description: 'The version of the service this statistic is related to',
    }),
    dailyCount: Type.Number({ description: 'The number of service mock invocations on this day' }),
    hourlyCount: Type.Optional(
      Type.Any({
        description:
          'The number of service mock invocations per hour of the day (keys range from 0 to 23)',
      }),
    ),
    minuteCount: Type.Optional(
      Type.Any({
        description:
          'The number of service mock invocations per minute of the day (keys range from 0 to 1439)',
      }),
    ),
  },
  {
    ref: 'DailyInvocationStatistic',
    description: 'The daily statistic of a service mock invocations',
  },
)

export type DailyInvocationStatistic = Static<typeof DailyInvocationStatisticSchema>

export const TestConformanceMetricSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of coverage metric' }),
    serviceId: Type.String({
      description: 'Unique identifier of the Service this metric is related to',
    }),
    aggregationLabelValue: Type.Optional(
      Type.String({ description: 'Value of the label used for metrics aggregation (if any)' }),
    ),
    maxPossibleScore: Type.Number({
      description:
        'Maximum conformance score that can be reached (depends on samples expresiveness)',
    }),
    currentScore: Type.Number({
      description: 'Current test conformance score for the related Service',
    }),
    lastUpdateDay: Type.Optional(
      Type.String({ description: 'The day of latest score update (in yyyyMMdd format)' }),
    ),
    latestTrend: Type.Optional(TrendSchema),
    latestScores: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description:
          'History of latest scores (key is date with format yyyyMMdd, value is score as double)',
      }),
    ),
  },
  {
    ref: 'TestConformanceMetric',
    description:
      'Represents the test conformance metrics (current score, history and evolution trend) of a Service',
  },
)

export type TestConformanceMetric = Static<typeof TestConformanceMetricSchema>

export const CounterMapSchema = Type.Record(Type.String(), Type.Number(), {
  ref: 'CounterMap',
  description: 'A generic map of counter',
})

export type CounterMap = Static<typeof CounterMapSchema>

export const TestResultSummarySchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of TestResult' }),
    testDate: Type.Integer({ description: 'Timestamp of creation date of this service' }),
    serviceId: Type.String({ description: 'Unique identifier of service tested' }),
    success: Type.Boolean({ description: 'Flag telling if test is a success' }),
  },
  {
    ref: 'TestResultSummary',
    description: 'Represents the summary result of a Service or API test run by Microcks. ',
  },
)

export type TestResultSummary = Static<typeof TestResultSummarySchema>

export const TestResultSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of TestResult' }),
    version: Type.Number({ description: 'Revision number of this test' }),
    testNumber: Type.Number({
      description: 'Incremental number for tracking number of tests of a service',
    }),
    testDate: Type.Integer({ description: 'Timestamp of creation date of this service' }),
    testedEndpoint: Type.String({ description: 'Endpoint used during test' }),
    serviceId: Type.String({ description: 'Unique identifier of service tested' }),
    elapsedTime: Type.Optional(
      Type.Number({ description: 'Elapsed time in milliseconds since test beginning' }),
    ),
    success: Type.Boolean({ description: 'Flag telling if test is a success' }),
    inProgress: Type.Boolean({ description: 'Flag telling is test is still in progress' }),
    runnerType: TestRunnerTypeSchema,
    testCaseResults: Type.Optional(
      Type.Array(TestCaseResultSchema, { description: 'TestCase results associated to this test' }),
    ),
    secretRef: Type.Optional(SecretRefSchema),
    operationHeaders: Type.Optional(OperationHeadersSchema),
    timeout: Type.Optional(
      Type.Integer({
        description: 'The maximum time (in milliseconds) to wait for this test ends',
      }),
    ),
  },
  {
    ref: 'TestResult',
    description:
      'Represents the result of a Service or API test run by Microcks. Tests are related to a service and made of multiple test cases corresponding to each operations / actions composing service. Tests are run against a specific endpoint named testedEndpoint. It holds global markers telling if test still ran, is a success, how many times is has taken and so on ...',
  },
)

export type TestResult = Static<typeof TestResultSchema>

export const JwtBearerSecurityScheme = {
  flows: {
    clientCredentials: {
      tokenUrl: 'https://keycloak.example.com/realms/microcks/protocol/openid-connect/token',
      refreshUrl: 'https://keycloak.example.com/realms/microcks/protocol/openid-connect/token',
      scopes: {
        user: 'Simple authenticated user',
        manager: 'Services & APIs content manager',
        admin: 'Administrator of the Microcks instance',
      },
    },
  },
  type: 'oauth2',
  description: 'JWT Bearer acquired using OAuth 2 Authentication flow or Direct Access Grant',
}

export const ServiceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Union([ServiceSchema, ServiceViewSchema]))),
    },
  },
  description: '',
}

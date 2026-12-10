import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const TestStepResultSchema = Schema.StructWithRest(
  Schema.Struct({
    success: Schema.Boolean.annotate({ description: 'Flag telling if test case is a success' }),
    elapsedTime: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Elapsed time in milliseconds since the test step beginning',
      }),
    ),
    requestName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of request this test step is bound to' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Error message that may be associated to this test step',
      }),
    ),
    eventMessageName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of event this test step is bound to' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['elapsedTome'].every((key) => Object.hasOwn(input, key))))
  .annotate({
    description:
      'TestStepResult is an entity embedded within TestCaseResult. They are created for each request associated with an operation / action of a microservice.',
  })

export type TestStepResult = Schema.Schema.Type<typeof TestStepResultSchema>

export const TestCaseResultSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Flag telling if test case is a success' }),
  elapsedTime: Schema.Number.annotate({
    description: 'Elapsed time in milliseconds since the test case beginning',
  }),
  operationName: Schema.String.annotate({
    description: 'Name of operation this test case is bound to',
  }),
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

export const ServiceRefSchema = Schema.Struct({
  serviceId: Schema.String.annotate({ description: 'Unique reference of a Service' }),
  name: Schema.String.annotate({ description: 'The Service name' }),
  version: Schema.String.annotate({ description: 'The Service version' }),
}).annotate({ description: 'Lightweight reference of an existing Service' })

export type ServiceRef = Schema.Schema.Type<typeof ServiceRefSchema>

export const SecretRefSchema = Schema.Struct({
  secretId: Schema.String.annotate({ description: 'Unique identifier or referenced Secret' }),
  name: Schema.String.annotate({ description: 'Distinct name of the referenced Secret' }),
}).annotate({
  description: 'Lightweight reference for an existing Secret',
  jsonSchemaExamples: [
    '{\n    "secretId": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal"\n}',
  ],
})

export type SecretRef = Schema.Schema.Type<typeof SecretRefSchema>

export const SecretSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of Secret' })),
  name: Schema.String.annotate({ description: 'Unique distinct name of Secret' }),
  username: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  tokenHeader: Schema.optionalKey(Schema.String),
  caCertPem: Schema.optionalKey(Schema.String),
  description: Schema.String.annotate({ description: 'Description of this Secret' }),
}).annotate({
  description:
    'A Secret allows grouping informations on how to access a restricted resource such as a repsoitory URL. Secrets are typically used by ImpoortJobs.',
  jsonSchemaExamples: [
    '{\n    "id": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal",\n    "description": "Gogs internal corporate repository",\n    "username": "team",\n    "password": "team",\n    "caCertPem": "-----BEGIN CERTIFICATE-----\\nMIIC6jCCAdKgAwIBAgIBATANBgkqhkiG9w0BAQsFADAmMSQwIgYDVQQDDBtvcGVu\\nc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIwHhcNMTgwNzE4MTA0ODIyWhcNMjMwNzE3\\nMTA0ODIzWjAmMSQwIgYDVQQDDBtvcGVuc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIw\\nggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCyaP1jlpnm8WpfCSnUa8Qt\\nhdUynOLLgElUtpWoW25wB9tO2ZmEj+fVsTyzEsW8+nfXXfRsBEzPm2ze9uEMTPTB\\nAY0k7DbLZfjmF1lCckUvvh1rR/8hoPuXETjXUuOdtm7gRHTOxLQyH2Qi/q0DYJAn\\nprKyRCLa35pRnykL6v4bHkqFnqDEho63i29XHhm2703moh4YCl1iYa2Rh6D44cjn\\n8lBCq6o7zoZSmc/aBamRkQrfZYcolR8OUtDS4oEB0zMftmea2ycashsLEMB+Cq4r\\n64NI2QM7qOxdTuXsDivHfLl7RTuWEOozGaJXoiPaGU/3d/KnY0gKJ2TC1KXt6Xjn\\nAgMBAAGjIzAhMA4GA1UdDwEB/wQEAwICpDAPBgNVHRMBAf8EBTADAQH/MA0GCSqG\\nSIb3DQEBCwUAA4IBAQCeUmxfUzw0VAFG6HvVYIsfvumiIvsSWmclGIZqNJyfMHFD\\nMy6xzPRNNfWe5aumGTJsuIzuXfDRcdO7KmH1d2/5brkvWpxp6svVrYPvcoXjl4VN\\nQR2mv5Di4KHfiiwvP3eeewjUZj+uREGqX2fcbJPHTPy32Kpb0H8Uy09BklhjC7QP\\ngRAGexPhU1oBL/CoOwbHKcQ6dxs/y1SxzI8gXEtec4z62CroI13iT7U0UjSqFBE4\\nKfrJombfz0d68781Z40ll+8my251ZNfbLBhQ3UHW0JnkBEQkE1aBorUoj2iakYvx\\nA2qZh+8q2b8MwMb2YsQ0dlxKd6c4tN3lmMnO4bnd\\n-----END CERTIFICATE-----"\n}',
  ],
})

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const TestCaseReturnDTOSchema = Schema.Struct({
  operationName: Schema.String.annotate({
    description: 'Name of related operation for this TestCase',
  }),
})

export type TestCaseReturnDTO = Schema.Schema.Type<typeof TestCaseReturnDTOSchema>

export const HeaderSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Unique distinct name of this Header' }),
  values: Schema.Array(Schema.String).annotate({ description: 'Values for this Header' }),
}).annotate({ description: 'Transport headers for both Requests and Responses' })

export type Header = Schema.Schema.Type<typeof HeaderSchema>

export const RequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of Request' })),
  name: Schema.String.annotate({ description: 'Unique distinct name of this Request' }),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body content for this request' }),
  ),
  operationId: Schema.String.annotate({
    description: 'Identifier of Operation this Request is associated to',
  }),
  testCaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of TestCase this Request is attached (in case of a test)',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(HeaderSchema).annotate({ description: 'Headers for this Request' }),
  ),
}).annotate({ description: 'A mock invocation or test request' })

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const ResponseSchema = Schema.Struct({
  operationId: Schema.String.annotate({
    description: 'Identifier of Operation this Response is associated to',
  }),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body content of this Response' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of Response' })),
  name: Schema.String.annotate({ description: 'Unique distinct name of this Response' }),
  testCaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of TestCase this Response is attached (in case of a test)',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(HeaderSchema).annotate({ description: 'Headers for this Response' }),
  ),
}).annotate({ description: 'A mock invocation or test response' })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const EventMessageSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of this message' }),
  mediaType: Schema.String.annotate({ description: 'Content type of message' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique distinct name of this message' }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body content for this message' }),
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
  headers: Schema.optionalKey(
    Schema.Array(HeaderSchema).annotate({ description: 'Headers for this message' }),
  ),
}).annotate({ description: '' })

export type EventMessage = Schema.Schema.Type<typeof EventMessageSchema>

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
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message if any' })),
  request: Schema.optionalKey(
    RequestSchema.annotate({ description: 'Request sent for this test' }),
  ),
  response: Schema.optionalKey(
    ResponseSchema.annotate({ description: 'Response returned for this test' }),
  ),
  eventMessage: Schema.optionalKey(
    EventMessageSchema.annotate({ description: 'Event Message received for this test' }),
  ),
}).annotate({
  description: 'TestReturn is used for wrapping the return code of a test step execution',
})

export type TestReturn = Schema.Schema.Type<typeof TestReturnSchema>

export const KeycloakConfigSchema = Schema.Struct({
  realm: Schema.String.annotate({ description: 'Authentication realm name' }),
  'auth-server-url': Schema.String.annotate({ description: 'SSO Server authentication url' }),
  'public-client': Schema.Boolean.annotate({
    description: 'Name of public-client that can be used for requesting OAuth token',
  }),
  'ssl-required': Schema.Literals(['none', 'external']).annotate({
    description: 'SSL certificates requirements',
  }),
  resource: Schema.String.annotate({
    description: 'Name of Keycloak resource/application used on client side',
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Whether Keycloak authentification and usage is enabled',
  }),
}).annotate({
  description: 'Representation of Keycloak / SSO configuration used by Microcks server',
})

export type KeycloakConfig = Schema.Schema.Type<typeof KeycloakConfigSchema>

export const AbstractExchangeSchema = Schema.Struct({
  type: Schema.Literals(['reqRespPair', 'unidirEvent']).annotate({
    description: 'Discriminant type for identifying kind of exchange',
  }),
}).annotate({ description: 'Abstract bean representing a Service or API Exchange.' })

export type AbstractExchange = Schema.Schema.Type<typeof AbstractExchangeSchema>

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

export const ParameterConstraintSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Parameter name' }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a required constraint" }),
  ),
  recopy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a recopy constraint" }),
  ),
  mustMatchRegexp: Schema.optionalKey(
    Schema.String.annotate({
      description: "Whether it's a regular expression matching constraint",
    }),
  ),
  in: Schema.optionalKey(
    Schema.Literals(['path', 'query', 'header']).annotate({ description: 'Parameter location' }),
  ),
}).annotate({
  description:
    'Companion object for Operation that may be used to express constraints on request parameters',
})

export type ParameterConstraint = Schema.Schema.Type<typeof ParameterConstraintSchema>

export const OperationOverrideDTOSchema = Schema.Struct({
  dispatcher: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of dispatcher to apply for this operation' }),
  ),
  dispatcherRules: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rules of dispatcher for this operation' }),
  ),
  defaultDelay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Default delay in milliseconds to apply to mock responses on this operation',
    }),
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

export const MetadataSchema = Schema.Struct({
  createdOn: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Creation date of attached object',
  }),
  lastUpdate: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Last update of attached object',
  }),
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Annotations of attached object',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels put on attached object',
    }),
  ),
}).annotate({
  description:
    'Commodity object for holding metadata on any entity. This object is inspired by Kubernetes metadata.',
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const StringArraySchema = Schema.Array(Schema.String).annotate({
  description: 'A simple array of String',
})

export type StringArray = Schema.Schema.Type<typeof StringArraySchema>

export const LabelsMapSchema = Schema.Record(Schema.String, StringArraySchema).annotate({
  description:
    'A map which keys are already used labels keys and values are already used values for this key',
})

export type LabelsMap = Schema.Schema.Type<typeof LabelsMapSchema>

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

export const MessageArraySchema = Schema.Array(ExchangeSchema).annotate({
  description: 'Array of Message for Service operations',
})

export type MessageArray = Schema.Schema.Type<typeof MessageArraySchema>

export const BindingSchema = Schema.Struct({
  type: Schema.Literals(['KAFKA', 'MQTT', 'WS', 'AMQP', 'NATS', 'GOOGLEPUBSUB']).annotate({
    description: 'Protocol binding identifier',
  }),
  keyType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of key for Kafka messages' }),
  ),
  destinationType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of destination for asynchronous messages of this operation',
    }),
  ),
  destinationName: Schema.String.annotate({
    description: 'Name of destination for asynchronous messages of this operation',
  }),
  qoS: Schema.optionalKey(
    Schema.String.annotate({ description: 'Quality of Service attribute for MQTT binding' }),
  ),
  persistent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Persistent attribute for MQTT binding' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP method for WebSocket binding' }),
  ),
}).annotate({ description: 'Protocol binding details for asynchronous operations' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const OperationSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Unique name of this Operation within Service scope',
  }),
  method: Schema.String.annotate({ description: 'Represents transport method' }),
  inputName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of input parameters in case of Xml based Service',
    }),
  ),
  outputName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of output parameters in case of Xml based Service',
    }),
  ),
  dispatcher: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dispatcher strategy used for mocks' }),
  ),
  dispatcherRules: Schema.optionalKey(
    Schema.String.annotate({ description: 'DispatcherRules used for mocks' }),
  ),
  defaultDelay: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Default response time delay for mocks' }),
  ),
  resourcePaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Paths the mocks endpoints are mapped on',
    }),
  ),
  parameterContraints: Schema.optionalKey(
    Schema.Array(ParameterConstraintSchema).annotate({
      description: 'Contraints that may apply to mock invocatino on this operation',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Record(Schema.String, BindingSchema).annotate({
      description: 'Map of protocol binding details for this operation',
    }),
  ),
}).annotate({ description: 'An Operation of a Service or API' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ServiceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for this Service or API' }),
  ),
  name: Schema.String.annotate({
    description: 'Distinct name for this Service or API (maybe shared among many versions)',
  }),
  version: Schema.String.annotate({ description: 'Distinct version for a named Service or API' }),
  type: Schema.Literals([
    'REST',
    'SOAP_HTTP',
    'GENERIC_REST',
    'GENERIC_EVENT',
    'EVENT',
    'GRPC',
    'GRAPHQL',
  ]).annotate({ description: 'Service or API Type' }),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({ description: 'Set of Operations for Service or API' }),
  ),
  xmlNS: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Associated Xml Namespace in case of Xml based Service',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema.annotate({ description: 'Metadata of Service' })),
}).annotate({
  description: 'Represents a Service or API definition as registred into Microcks repository',
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const ServiceViewSchema = Schema.Struct({
  service: ServiceSchema.annotate({ description: 'Wrapped service description' }),
  messagesMap: Schema.Record(Schema.String, MessageArraySchema).annotate({
    description:
      'Map of messages for this Service. Keys are operation name, values are array of messages for this operation',
  }),
}).annotate({ description: 'Aggregate bean for grouping a Service an its messages pairs' })

export type ServiceView = Schema.Schema.Type<typeof ServiceViewSchema>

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

export const HeaderDTOSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Unique distinct name of this Header' }),
  values: Schema.String.annotate({
    description: 'Values for this header (comma separated strings)',
  }),
}).annotate({ description: 'Data Transfert Object for headers of both Requests and Responses' })

export type HeaderDTO = Schema.Schema.Type<typeof HeaderDTOSchema>

export const OperationHeadersSchema = Schema.Record(
  Schema.String,
  Schema.Array(HeaderDTOSchema),
).annotate({
  description:
    'Specification of additional headers for a Service/API operations. Keys are operation name or "globals" (if header applies to all), values are Header objects DTO.',
})

export type OperationHeaders = Schema.Schema.Type<typeof OperationHeadersSchema>

export const TestRequestSchema = Schema.Struct({
  serviceId: Schema.String.annotate({ description: 'Unique identifier of service to test' }),
  testEndpoint: Schema.String.annotate({ description: 'Endpoint to test for this service' }),
  runnerType: TestRunnerTypeSchema.annotate({ description: 'Runner used for this test' }),
  timeout: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum time (in milliseconds) to wait for this test ends',
  }),
  filteredOperations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A restriction on service operations to test',
    }),
  ),
  operationHeaders: Schema.optionalKey(
    OperationHeadersSchema.annotate({ description: 'This test operations headers override' }),
  ),
  secretName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of Secret to use for connecting the test endpoint',
    }),
  ),
}).annotate({
  description: 'Test request is a minimalist wrapper for requesting the launch of a new test',
})

export type TestRequest = Schema.Schema.Type<typeof TestRequestSchema>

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
  'POSTMAN_COLLECTION',
]).annotate({ description: 'Types of managed resources for Services or APIs' })

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const ResourceSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Uniquer identifier of this Service or API Resource' }),
  name: Schema.String.annotate({
    description: 'Unique name/business identifier for this Service or API resource',
  }),
  content: Schema.String.annotate({ description: 'String content of this resource' }),
  type: ResourceTypeSchema.annotate({ description: 'Type of this Service or API resource' }),
  serviceId: Schema.String.annotate({
    description: 'Unique identifier of the Servoce or API this resource is attached to',
  }),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Relatvie path of this resource regarding main resource',
    }),
  ),
  sourceArtifact: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short name of the artifact this resource was extracted from',
    }),
  ),
}).annotate({
  description: 'Resource represents a Service or API artifacts such as specification, contract',
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ImportJobSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of ImportJob' })),
  name: Schema.String.annotate({ description: 'Unique distinct name of this ImportJob' }),
  repositoryUrl: Schema.String.annotate({
    description: 'URL of mocks and tests repository artifact',
  }),
  repositoryDisableSSLValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to disable SSL certificate verification when checking repository',
    }),
  ),
  frequency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reserved for future usage' }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation date for this ImportJob' }),
  ),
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
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this ImportJob is active (ie. scheduled for execution)',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
    }),
  ),
  serviceRefs: Schema.optionalKey(
    Schema.Array(ServiceRefSchema).annotate({
      description: 'References of Services discovered when checking repository',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema.annotate({ description: 'Metadata of ImportJob' })),
  secretRef: Schema.optionalKey(
    SecretRefSchema.annotate({
      description: 'Reference of a Secret to used when checking repository',
    }),
  ),
  mainArtifact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag telling if considered as primary or secondary artifact. Default to `true`',
    }),
  ),
}).annotate({
  description:
    'An ImportJob allow defining a repository artifact to poll for discovering Services and APIs mocks and tests',
})

export type ImportJob = Schema.Schema.Type<typeof ImportJobSchema>

export const ArtifactUploadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({ description: 'The artifact to upload' }),
}).annotate({
  description:
    'Artifact to be imported by Microcks.\nThis structure represents a mime-multipart file upload (as specified here: https://swagger.io/docs/specification/describing-request-body/file-upload/)',
})

export type ArtifactUpload = Schema.Schema.Type<typeof ArtifactUploadSchema>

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

export const FeaturesConfigSchema = Schema.Struct({
  'repository-filter': Schema.optionalKey(
    Schema.Struct({
      'label-label': Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.String),
      'label-list': Schema.optionalKey(Schema.String),
      'label-key': Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Repository filtering feature properties' }),
  ),
  'microcks-hub': Schema.optionalKey(
    Schema.Struct({
      'allowed-roles': Schema.optionalKey(Schema.String),
      endpoint: Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Microcks Hub feature properties' }),
  ),
  'repository-tenancy': Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.String),
      'artifact-import-allowed-roles': Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Repository tenancy feature properties' }),
  ),
  'async-api': Schema.optionalKey(
    Schema.Struct({
      'default-binding': Schema.optionalKey(Schema.String),
      'endpoint-MQTT': Schema.optionalKey(Schema.String),
      'endpoint-WS': Schema.optionalKey(Schema.String),
      'endpoint-KAFKA': Schema.optionalKey(Schema.String),
      'endpoint-AMQP': Schema.optionalKey(Schema.String),
      'endpoint-NATS': Schema.optionalKey(Schema.String),
      'endpoint-GOOGLEPUBSUB': Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.String),
      frequencies: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Asynchronous feature properties' }),
  ),
}).annotate({
  description: 'Representation of optional features configuration used by Microcks server',
  jsonSchemaExamples: [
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
})

export type FeaturesConfig = Schema.Schema.Type<typeof FeaturesConfigSchema>

export const SnapshotUploadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({ description: 'The repository snapshot file' }),
}).annotate({ description: 'Upload of a repository snapshot file' })

export type SnapshotUpload = Schema.Schema.Type<typeof SnapshotUploadSchema>

export const TrendSchema = Schema.Literals(['DOWN', 'LOW_DOWN', 'STABLE', 'LOW_UP', 'UP']).annotate(
  { description: 'Evolution trend qualifier' },
)

export type Trend = Schema.Schema.Type<typeof TrendSchema>

export const WeightedMetricValueSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Metric name or serie name' }),
  weight: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Weight of this metric value (typically a percentage)',
  }),
  value: Schema.Number.check(Schema.isInt()).annotate({ description: 'The value of this metric' }),
}).annotate({ description: 'Value of a metric with an associated weight' })

export type WeightedMetricValue = Schema.Schema.Type<typeof WeightedMetricValueSchema>

export const DailyInvocationStatisticSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of this statistic object' }),
  day: Schema.String.annotate({
    description: 'The day (formatted as yyyyMMdd string) represented by this statistic',
  }),
  serviceName: Schema.String.annotate({
    description: 'The name of the service this statistic is related to',
  }),
  serviceVersion: Schema.String.annotate({
    description: 'The version of the service this statistic is related to',
  }),
  dailyCount: Schema.Number.annotate({
    description: 'The number of service mock invocations on this day',
  }),
  hourlyCount: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'The number of service mock invocations per hour of the day (keys range from 0 to 23)',
    }),
  ),
  minuteCount: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'The number of service mock invocations per minute of the day (keys range from 0 to 1439)',
    }),
  ),
}).annotate({ description: 'The daily statistic of a service mock invocations' })

export type DailyInvocationStatistic = Schema.Schema.Type<typeof DailyInvocationStatisticSchema>

export const TestConformanceMetricSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of coverage metric' }),
  serviceId: Schema.String.annotate({
    description: 'Unique identifier of the Service this metric is related to',
  }),
  aggregationLabelValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of the label used for metrics aggregation (if any)',
    }),
  ),
  maxPossibleScore: Schema.Number.annotate({
    description: 'Maximum conformance score that can be reached (depends on samples expresiveness)',
  }),
  currentScore: Schema.Number.annotate({
    description: 'Current test conformance score for the related Service',
  }),
  lastUpdateDay: Schema.optionalKey(
    Schema.String.annotate({ description: 'The day of latest score update (in yyyyMMdd format)' }),
  ),
  latestTrend: Schema.optionalKey(
    TrendSchema.annotate({ description: 'Evolution trend of currentScore' }),
  ),
  latestScores: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'History of latest scores (key is date with format yyyyMMdd, value is score as double)',
    }),
  ),
}).annotate({
  description:
    'Represents the test conformance metrics (current score, history and evolution trend) of a Service',
})

export type TestConformanceMetric = Schema.Schema.Type<typeof TestConformanceMetricSchema>

export const CounterMapSchema = Schema.Record(Schema.String, Schema.Number).annotate({
  description: 'A generic map of counter',
})

export type CounterMap = Schema.Schema.Type<typeof CounterMapSchema>

export const TestResultSummarySchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of TestResult' }),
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
  serviceId: Schema.String.annotate({ description: 'Unique identifier of service tested' }),
  success: Schema.Boolean.annotate({ description: 'Flag telling if test is a success' }),
}).annotate({
  description: 'Represents the summary result of a Service or API test run by Microcks. ',
})

export type TestResultSummary = Schema.Schema.Type<typeof TestResultSummarySchema>

export const TestResultSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of TestResult' }),
  version: Schema.Number.annotate({ description: 'Revision number of this test' }),
  testNumber: Schema.Number.annotate({
    description: 'Incremental number for tracking number of tests of a service',
  }),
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
  testedEndpoint: Schema.String.annotate({ description: 'Endpoint used during test' }),
  serviceId: Schema.String.annotate({ description: 'Unique identifier of service tested' }),
  elapsedTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Elapsed time in milliseconds since test beginning' }),
  ),
  success: Schema.Boolean.annotate({ description: 'Flag telling if test is a success' }),
  inProgress: Schema.Boolean.annotate({ description: 'Flag telling is test is still in progress' }),
  runnerType: TestRunnerTypeSchema.annotate({ description: 'Runner used for this test' }),
  testCaseResults: Schema.optionalKey(
    Schema.Array(TestCaseResultSchema).annotate({
      description: 'TestCase results associated to this test',
    }),
  ),
  secretRef: Schema.optionalKey(
    SecretRefSchema.annotate({
      description: 'The referrence of the Secret used for connecting to test endpoint',
    }),
  ),
  operationHeaders: Schema.optionalKey(
    OperationHeadersSchema.annotate({ description: 'This test operations headers override' }),
  ),
  timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum time (in milliseconds) to wait for this test ends',
    }),
  ),
}).annotate({
  description:
    'Represents the result of a Service or API test run by Microcks. Tests are related to a service and made of multiple test cases corresponding to each operations / actions composing service. Tests are run against a specific endpoint named testedEndpoint. It holds global markers telling if test still ran, is a success, how many times is has taken and so on ...',
})

export type TestResult = Schema.Schema.Type<typeof TestResultSchema>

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
  content: { 'application/json': { schema: Schema.Union([ServiceSchema, ServiceViewSchema]) } },
  description: '',
}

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

export const putServicesIdOperationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ operationName: Schema.String })),
  json: Schema.toStandardSchemaV1(OperationOverrideDTOSchema),
})

export const putServicesIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(MetadataSchema),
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

export const getTestsIdMessagesTestCaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, testCaseId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RequestResponsePairSchema)),
})

export const postTestsIdTestCaseResultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(TestCaseReturnDTOSchema),
  response: Schema.toStandardSchemaV1(TestCaseResultSchema),
})

export const getTestsIdEventsTestCaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, testCaseId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(UnidirectionalEventSchema)),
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

export const getJobsCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CounterSchema),
})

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

export const getSecretsCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CounterSchema),
})

export const getKeycloakConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(KeycloakConfigSchema),
})

export const getResourcesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ResourceSchema),
})

export const getResourcesServiceServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ResourceSchema)),
})

export const getFeaturesConfigHandler = defineHandler({})

export const postImportHandler = defineHandler({
  form: Schema.toStandardSchemaV1(SnapshotUploadSchema),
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

export const getMetricsInvocationsGlobalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ day: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DailyInvocationStatisticSchema),
})

export const getMetricsConformanceAggregateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(WeightedMetricValueSchema)),
})

export const getMetricsConformanceServiceServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(TestConformanceMetricSchema),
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

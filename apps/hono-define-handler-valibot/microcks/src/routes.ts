import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TestStepResultSchema = v.pipe(
  v.pipe(
    v.looseObject({
      success: v.pipe(v.boolean(), v.description('Flag telling if test case is a success')),
      elapsedTime: v.optional(
        v.pipe(
          v.number(),
          v.description('Elapsed time in milliseconds since the test step beginning'),
        ),
      ),
      requestName: v.optional(
        v.pipe(v.string(), v.description('Name of request this test step is bound to')),
      ),
      message: v.optional(
        v.pipe(v.string(), v.description('Error message that may be associated to this test step')),
      ),
      eventMessageName: v.optional(
        v.pipe(v.string(), v.description('Name of event this test step is bound to')),
      ),
    }),
    v.check((input) => ['elapsedTome'].every((key) => Object.hasOwn(input, key))),
  ),
  v.description(
    'TestStepResult is an entity embedded within TestCaseResult. They are created for each request associated with an operation / action of a microservice.',
  ),
)

export type TestStepResult = v.InferOutput<typeof TestStepResultSchema>

export const TestCaseResultSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.description('Flag telling if test case is a success')),
    elapsedTime: v.pipe(
      v.number(),
      v.description('Elapsed time in milliseconds since the test case beginning'),
    ),
    operationName: v.pipe(
      v.string(),
      v.description('Name of operation this test case is bound to'),
    ),
    testStepResults: v.optional(
      v.pipe(
        v.array(TestStepResultSchema),
        v.description('Test steps associated to this test case'),
      ),
    ),
  }),
  v.description(
    'Companion objects for TestResult. Each TestCaseResult correspond to a particuliar service operation / action reference by the operationName field. TestCaseResults owns a collection of TestStepResults (one for every request associated to service operation / action).',
  ),
)

export type TestCaseResult = v.InferOutput<typeof TestCaseResultSchema>

export const ServiceRefSchema = v.pipe(
  v.object({
    serviceId: v.pipe(v.string(), v.description('Unique reference of a Service')),
    name: v.pipe(v.string(), v.description('The Service name')),
    version: v.pipe(v.string(), v.description('The Service version')),
  }),
  v.description('Lightweight reference of an existing Service'),
)

export type ServiceRef = v.InferOutput<typeof ServiceRefSchema>

export const SecretRefSchema = v.pipe(
  v.object({
    secretId: v.pipe(v.string(), v.description('Unique identifier or referenced Secret')),
    name: v.pipe(v.string(), v.description('Distinct name of the referenced Secret')),
  }),
  v.description('Lightweight reference for an existing Secret'),
  v.metadata({
    examples: ['{\n    "secretId": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal"\n}'],
  }),
)

export type SecretRef = v.InferOutput<typeof SecretRefSchema>

export const SecretSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('Unique identifier of Secret'))),
    name: v.pipe(v.string(), v.description('Unique distinct name of Secret')),
    username: v.optional(v.string()),
    password: v.optional(v.string()),
    token: v.optional(v.string()),
    tokenHeader: v.optional(v.string()),
    caCertPem: v.optional(v.string()),
    description: v.pipe(v.string(), v.description('Description of this Secret')),
  }),
  v.description(
    'A Secret allows grouping informations on how to access a restricted resource such as a repsoitory URL. Secrets are typically used by ImpoortJobs.',
  ),
  v.metadata({
    examples: [
      '{\n    "id": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal",\n    "description": "Gogs internal corporate repository",\n    "username": "team",\n    "password": "team",\n    "caCertPem": "-----BEGIN CERTIFICATE-----\\nMIIC6jCCAdKgAwIBAgIBATANBgkqhkiG9w0BAQsFADAmMSQwIgYDVQQDDBtvcGVu\\nc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIwHhcNMTgwNzE4MTA0ODIyWhcNMjMwNzE3\\nMTA0ODIzWjAmMSQwIgYDVQQDDBtvcGVuc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIw\\nggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCyaP1jlpnm8WpfCSnUa8Qt\\nhdUynOLLgElUtpWoW25wB9tO2ZmEj+fVsTyzEsW8+nfXXfRsBEzPm2ze9uEMTPTB\\nAY0k7DbLZfjmF1lCckUvvh1rR/8hoPuXETjXUuOdtm7gRHTOxLQyH2Qi/q0DYJAn\\nprKyRCLa35pRnykL6v4bHkqFnqDEho63i29XHhm2703moh4YCl1iYa2Rh6D44cjn\\n8lBCq6o7zoZSmc/aBamRkQrfZYcolR8OUtDS4oEB0zMftmea2ycashsLEMB+Cq4r\\n64NI2QM7qOxdTuXsDivHfLl7RTuWEOozGaJXoiPaGU/3d/KnY0gKJ2TC1KXt6Xjn\\nAgMBAAGjIzAhMA4GA1UdDwEB/wQEAwICpDAPBgNVHRMBAf8EBTADAQH/MA0GCSqG\\nSIb3DQEBCwUAA4IBAQCeUmxfUzw0VAFG6HvVYIsfvumiIvsSWmclGIZqNJyfMHFD\\nMy6xzPRNNfWe5aumGTJsuIzuXfDRcdO7KmH1d2/5brkvWpxp6svVrYPvcoXjl4VN\\nQR2mv5Di4KHfiiwvP3eeewjUZj+uREGqX2fcbJPHTPy32Kpb0H8Uy09BklhjC7QP\\ngRAGexPhU1oBL/CoOwbHKcQ6dxs/y1SxzI8gXEtec4z62CroI13iT7U0UjSqFBE4\\nKfrJombfz0d68781Z40ll+8my251ZNfbLBhQ3UHW0JnkBEQkE1aBorUoj2iakYvx\\nA2qZh+8q2b8MwMb2YsQ0dlxKd6c4tN3lmMnO4bnd\\n-----END CERTIFICATE-----"\n}',
    ],
  }),
)

export type Secret = v.InferOutput<typeof SecretSchema>

export const TestCaseReturnDTOSchema = v.object({
  operationName: v.pipe(v.string(), v.description('Name of related operation for this TestCase')),
})

export type TestCaseReturnDTO = v.InferOutput<typeof TestCaseReturnDTOSchema>

export const HeaderSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Unique distinct name of this Header')),
    values: v.pipe(v.array(v.string()), v.description('Values for this Header')),
  }),
  v.description('Transport headers for both Requests and Responses'),
)

export type Header = v.InferOutput<typeof HeaderSchema>

export const RequestSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('Unique identifier of Request'))),
    name: v.pipe(v.string(), v.description('Unique distinct name of this Request')),
    content: v.optional(v.pipe(v.string(), v.description('Body content for this request'))),
    operationId: v.pipe(
      v.string(),
      v.description('Identifier of Operation this Request is associated to'),
    ),
    testCaseId: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier of TestCase this Request is attached (in case of a test)'),
      ),
    ),
    headers: v.optional(v.pipe(v.array(HeaderSchema), v.description('Headers for this Request'))),
  }),
  v.description('A mock invocation or test request'),
)

export type Request = v.InferOutput<typeof RequestSchema>

export const ResponseSchema = v.pipe(
  v.object({
    operationId: v.pipe(
      v.string(),
      v.description('Identifier of Operation this Response is associated to'),
    ),
    content: v.optional(v.pipe(v.string(), v.description('Body content of this Response'))),
    id: v.optional(v.pipe(v.string(), v.description('Unique identifier of Response'))),
    name: v.pipe(v.string(), v.description('Unique distinct name of this Response')),
    testCaseId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique identifier of TestCase this Response is attached (in case of a test)',
        ),
      ),
    ),
    headers: v.optional(v.pipe(v.array(HeaderSchema), v.description('Headers for this Response'))),
  }),
  v.description('A mock invocation or test response'),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const EventMessageSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of this message')),
    mediaType: v.pipe(v.string(), v.description('Content type of message')),
    name: v.optional(v.pipe(v.string(), v.description('Unique distinct name of this message'))),
    content: v.optional(v.pipe(v.string(), v.description('Body content for this message'))),
    operationId: v.optional(
      v.pipe(v.string(), v.description('Identifier of Operation this message is associated to')),
    ),
    testCaseId: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier of TestCase this message is attached (in case of a test)'),
      ),
    ),
    headers: v.optional(v.pipe(v.array(HeaderSchema), v.description('Headers for this message'))),
  }),
  v.description(''),
)

export type EventMessage = v.InferOutput<typeof EventMessageSchema>

export const TestReturnSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Return code for test (0 means Success, 1 means Failure)'),
    ),
    elapsedTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Elapsed time in milliseconds'),
    ),
    message: v.optional(v.pipe(v.string(), v.description('Error message if any'))),
    request: v.optional(v.pipe(RequestSchema, v.description('Request sent for this test'))),
    response: v.optional(v.pipe(ResponseSchema, v.description('Response returned for this test'))),
    eventMessage: v.optional(
      v.pipe(EventMessageSchema, v.description('Event Message received for this test')),
    ),
  }),
  v.description('TestReturn is used for wrapping the return code of a test step execution'),
)

export type TestReturn = v.InferOutput<typeof TestReturnSchema>

export const KeycloakConfigSchema = v.pipe(
  v.object({
    realm: v.pipe(v.string(), v.description('Authentication realm name')),
    'auth-server-url': v.pipe(v.string(), v.description('SSO Server authentication url')),
    'public-client': v.pipe(
      v.boolean(),
      v.description('Name of public-client that can be used for requesting OAuth token'),
    ),
    'ssl-required': v.pipe(
      v.picklist(['none', 'external']),
      v.description('SSL certificates requirements'),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Name of Keycloak resource/application used on client side'),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether Keycloak authentification and usage is enabled'),
    ),
  }),
  v.description('Representation of Keycloak / SSO configuration used by Microcks server'),
)

export type KeycloakConfig = v.InferOutput<typeof KeycloakConfigSchema>

export const AbstractExchangeSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['reqRespPair', 'unidirEvent']),
      v.description('Discriminant type for identifying kind of exchange'),
    ),
  }),
  v.description('Abstract bean representing a Service or API Exchange.'),
)

export type AbstractExchange = v.InferOutput<typeof AbstractExchangeSchema>

export const RequestResponsePairSchema = v.pipe(
  v.intersect([
    v.object({
      request: v.pipe(RequestSchema, v.description('The request part of the pair')),
      response: v.pipe(ResponseSchema, v.description('The Response part of the pair')),
    }),
    AbstractExchangeSchema,
  ]),
  v.description('Request associated with corresponding Response'),
)

export type RequestResponsePair = v.InferOutput<typeof RequestResponsePairSchema>

export const ParameterConstraintSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Parameter name')),
    required: v.optional(v.pipe(v.boolean(), v.description("Whether it's a required constraint"))),
    recopy: v.optional(v.pipe(v.boolean(), v.description("Whether it's a recopy constraint"))),
    mustMatchRegexp: v.optional(
      v.pipe(v.string(), v.description("Whether it's a regular expression matching constraint")),
    ),
    in: v.optional(
      v.pipe(v.picklist(['path', 'query', 'header']), v.description('Parameter location')),
    ),
  }),
  v.description(
    'Companion object for Operation that may be used to express constraints on request parameters',
  ),
)

export type ParameterConstraint = v.InferOutput<typeof ParameterConstraintSchema>

export const OperationOverrideDTOSchema = v.pipe(
  v.partial(
    v.object({
      dispatcher: v.pipe(
        v.string(),
        v.description('Type of dispatcher to apply for this operation'),
      ),
      dispatcherRules: v.pipe(v.string(), v.description('Rules of dispatcher for this operation')),
      defaultDelay: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Default delay in milliseconds to apply to mock responses on this operation'),
      ),
      parameterConstraints: v.pipe(
        v.array(ParameterConstraintSchema),
        v.description('Constraints that may apply to incoming parameters on this operation'),
      ),
    }),
  ),
  v.description('Data Transfer object for grouping the mutable properties of an Operation'),
)

export type OperationOverrideDTO = v.InferOutput<typeof OperationOverrideDTOSchema>

export const MetadataSchema = v.pipe(
  v.object({
    createdOn: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Creation date of attached object'),
    ),
    lastUpdate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Last update of attached object'),
    ),
    annotations: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('Annotations of attached object')),
    ),
    labels: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('Labels put on attached object')),
    ),
  }),
  v.description(
    'Commodity object for holding metadata on any entity. This object is inspired by Kubernetes metadata.',
  ),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const StringArraySchema = v.pipe(
  v.array(v.string()),
  v.description('A simple array of String'),
)

export type StringArray = v.InferOutput<typeof StringArraySchema>

export const LabelsMapSchema = v.pipe(
  v.record(v.string(), StringArraySchema),
  v.description(
    'A map which keys are already used labels keys and values are already used values for this key',
  ),
)

export type LabelsMap = v.InferOutput<typeof LabelsMapSchema>

export const UnidirectionalEventSchema = v.pipe(
  v.intersect([
    v.object({
      eventMessage: v.pipe(
        EventMessageSchema,
        v.description('Asynchronous message for this unidirectional event'),
      ),
    }),
    AbstractExchangeSchema,
  ]),
  v.description('Representation of an unidirectional exchange as an event message'),
)

export type UnidirectionalEvent = v.InferOutput<typeof UnidirectionalEventSchema>

export const ExchangeSchema = v.pipe(
  v.union([
    v.intersect([RequestResponsePairSchema, v.object({ type: v.literal('reqRespPair') })]),
    v.intersect([UnidirectionalEventSchema, v.object({ type: v.literal('unidirEvent') })]),
  ]),
  v.description(
    'Abstract representation of a Service or API exchange type (request/response, event based, ...)',
  ),
)

export type Exchange = v.InferOutput<typeof ExchangeSchema>

export const MessageArraySchema = v.pipe(
  v.array(ExchangeSchema),
  v.description('Array of Message for Service operations'),
)

export type MessageArray = v.InferOutput<typeof MessageArraySchema>

export const BindingSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['KAFKA', 'MQTT', 'WS', 'AMQP', 'NATS', 'GOOGLEPUBSUB']),
      v.description('Protocol binding identifier'),
    ),
    keyType: v.optional(v.pipe(v.string(), v.description('Type of key for Kafka messages'))),
    destinationType: v.optional(
      v.pipe(
        v.string(),
        v.description('Type of destination for asynchronous messages of this operation'),
      ),
    ),
    destinationName: v.pipe(
      v.string(),
      v.description('Name of destination for asynchronous messages of this operation'),
    ),
    qoS: v.optional(
      v.pipe(v.string(), v.description('Quality of Service attribute for MQTT binding')),
    ),
    persistent: v.optional(
      v.pipe(v.boolean(), v.description('Persistent attribute for MQTT binding')),
    ),
    method: v.optional(v.pipe(v.string(), v.description('HTTP method for WebSocket binding'))),
  }),
  v.description('Protocol binding details for asynchronous operations'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const OperationSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Unique name of this Operation within Service scope')),
    method: v.pipe(v.string(), v.description('Represents transport method')),
    inputName: v.optional(
      v.pipe(v.string(), v.description('Name of input parameters in case of Xml based Service')),
    ),
    outputName: v.optional(
      v.pipe(v.string(), v.description('Name of output parameters in case of Xml based Service')),
    ),
    dispatcher: v.optional(v.pipe(v.string(), v.description('Dispatcher strategy used for mocks'))),
    dispatcherRules: v.optional(
      v.pipe(v.string(), v.description('DispatcherRules used for mocks')),
    ),
    defaultDelay: v.optional(
      v.pipe(v.number(), v.description('Default response time delay for mocks')),
    ),
    resourcePaths: v.optional(
      v.pipe(v.array(v.string()), v.description('Paths the mocks endpoints are mapped on')),
    ),
    parameterContraints: v.optional(
      v.pipe(
        v.array(ParameterConstraintSchema),
        v.description('Contraints that may apply to mock invocatino on this operation'),
      ),
    ),
    bindings: v.optional(
      v.pipe(
        v.record(v.string(), BindingSchema),
        v.description('Map of protocol binding details for this operation'),
      ),
    ),
  }),
  v.description('An Operation of a Service or API'),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ServiceSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('Unique identifier for this Service or API'))),
    name: v.pipe(
      v.string(),
      v.description('Distinct name for this Service or API (maybe shared among many versions)'),
    ),
    version: v.pipe(v.string(), v.description('Distinct version for a named Service or API')),
    type: v.pipe(
      v.picklist([
        'REST',
        'SOAP_HTTP',
        'GENERIC_REST',
        'GENERIC_EVENT',
        'EVENT',
        'GRPC',
        'GRAPHQL',
      ]),
      v.description('Service or API Type'),
    ),
    operations: v.optional(
      v.pipe(v.array(OperationSchema), v.description('Set of Operations for Service or API')),
    ),
    xmlNS: v.optional(
      v.pipe(v.string(), v.description('Associated Xml Namespace in case of Xml based Service')),
    ),
    metadata: v.optional(v.pipe(MetadataSchema, v.description('Metadata of Service'))),
  }),
  v.description('Represents a Service or API definition as registred into Microcks repository'),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceViewSchema = v.pipe(
  v.object({
    service: v.pipe(ServiceSchema, v.description('Wrapped service description')),
    messagesMap: v.pipe(
      v.record(v.string(), MessageArraySchema),
      v.description(
        'Map of messages for this Service. Keys are operation name, values are array of messages for this operation',
      ),
    ),
  }),
  v.description('Aggregate bean for grouping a Service an its messages pairs'),
)

export type ServiceView = v.InferOutput<typeof ServiceViewSchema>

export const TestRunnerTypeSchema = v.pipe(
  v.picklist([
    'HTTP',
    'SOAP_HTTP',
    'SOAP_UI',
    'POSTMAN',
    'OPEN_API_SCHEMA',
    'ASYNC_API_SCHEMA',
    'GRPC_PROTOBUF',
    'GRAPHQL_SCHEMA',
  ]),
  v.description(
    'Type of test strategy (different strategies are implemented by different runners)',
  ),
)

export type TestRunnerType = v.InferOutput<typeof TestRunnerTypeSchema>

export const HeaderDTOSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Unique distinct name of this Header')),
    values: v.pipe(v.string(), v.description('Values for this header (comma separated strings)')),
  }),
  v.description('Data Transfert Object for headers of both Requests and Responses'),
)

export type HeaderDTO = v.InferOutput<typeof HeaderDTOSchema>

export const OperationHeadersSchema = v.pipe(
  v.record(v.string(), v.array(HeaderDTOSchema)),
  v.description(
    'Specification of additional headers for a Service/API operations. Keys are operation name or "globals" (if header applies to all), values are Header objects DTO.',
  ),
)

export type OperationHeaders = v.InferOutput<typeof OperationHeadersSchema>

export const TestRequestSchema = v.pipe(
  v.object({
    serviceId: v.pipe(v.string(), v.description('Unique identifier of service to test')),
    testEndpoint: v.pipe(v.string(), v.description('Endpoint to test for this service')),
    runnerType: v.pipe(TestRunnerTypeSchema, v.description('Runner used for this test')),
    timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum time (in milliseconds) to wait for this test ends'),
    ),
    filteredOperations: v.optional(
      v.pipe(v.array(v.string()), v.description('A restriction on service operations to test')),
    ),
    operationHeaders: v.optional(
      v.pipe(OperationHeadersSchema, v.description('This test operations headers override')),
    ),
    secretName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of Secret to use for connecting the test endpoint'),
      ),
    ),
  }),
  v.description('Test request is a minimalist wrapper for requesting the launch of a new test'),
)

export type TestRequest = v.InferOutput<typeof TestRequestSchema>

export const ResourceTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Types of managed resources for Services or APIs'),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Uniquer identifier of this Service or API Resource')),
    name: v.pipe(
      v.string(),
      v.description('Unique name/business identifier for this Service or API resource'),
    ),
    content: v.pipe(v.string(), v.description('String content of this resource')),
    type: v.pipe(ResourceTypeSchema, v.description('Type of this Service or API resource')),
    serviceId: v.pipe(
      v.string(),
      v.description('Unique identifier of the Servoce or API this resource is attached to'),
    ),
    path: v.optional(
      v.pipe(v.string(), v.description('Relatvie path of this resource regarding main resource')),
    ),
    sourceArtifact: v.optional(
      v.pipe(
        v.string(),
        v.description('Short name of the artifact this resource was extracted from'),
      ),
    ),
  }),
  v.description('Resource represents a Service or API artifacts such as specification, contract'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ImportJobSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('Unique identifier of ImportJob'))),
    name: v.pipe(v.string(), v.description('Unique distinct name of this ImportJob')),
    repositoryUrl: v.pipe(v.string(), v.description('URL of mocks and tests repository artifact')),
    repositoryDisableSSLValidation: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to disable SSL certificate verification when checking repository'),
      ),
    ),
    frequency: v.optional(v.pipe(v.string(), v.description('Reserved for future usage'))),
    createdDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation date for this ImportJob'),
      ),
    ),
    lastImportDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date last import was done'),
      ),
    ),
    lastImportError: v.optional(
      v.pipe(v.string(), v.description('Error message of last import (if any)')),
    ),
    active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether this ImportJob is active (ie. scheduled for execution)'),
      ),
    ),
    etag: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
        ),
      ),
    ),
    serviceRefs: v.optional(
      v.pipe(
        v.array(ServiceRefSchema),
        v.description('References of Services discovered when checking repository'),
      ),
    ),
    metadata: v.optional(v.pipe(MetadataSchema, v.description('Metadata of ImportJob'))),
    secretRef: v.optional(
      v.pipe(
        SecretRefSchema,
        v.description('Reference of a Secret to used when checking repository'),
      ),
    ),
    mainArtifact: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Flag telling if considered as primary or secondary artifact. Default to `true`',
        ),
      ),
    ),
  }),
  v.description(
    'An ImportJob allow defining a repository artifact to poll for discovering Services and APIs mocks and tests',
  ),
)

export type ImportJob = v.InferOutput<typeof ImportJobSchema>

export const ArtifactUploadSchema = v.pipe(
  v.object({ file: v.pipe(v.file(), v.description('The artifact to upload')) }),
  v.description(
    'Artifact to be imported by Microcks.\nThis structure represents a mime-multipart file upload (as specified here: https://swagger.io/docs/specification/describing-request-body/file-upload/)',
  ),
)

export type ArtifactUpload = v.InferOutput<typeof ArtifactUploadSchema>

export const CounterSchema = v.pipe(
  v.partial(
    v.object({
      counter: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items in a resource collection'),
      ),
    }),
  ),
  v.description('A simple Counter type.'),
  v.metadata({ examples: ['{\n    "counter": 12\n}'] }),
)

export type Counter = v.InferOutput<typeof CounterSchema>

export const FeaturesConfigSchema = v.pipe(
  v.partial(
    v.looseObject({
      'repository-filter': v.pipe(
        v.partial(
          v.object({
            'label-label': v.string(),
            enabled: v.string(),
            'label-list': v.string(),
            'label-key': v.string(),
          }),
        ),
        v.description('Repository filtering feature properties'),
      ),
      'microcks-hub': v.pipe(
        v.partial(
          v.object({ 'allowed-roles': v.string(), endpoint: v.string(), enabled: v.string() }),
        ),
        v.description('Microcks Hub feature properties'),
      ),
      'repository-tenancy': v.pipe(
        v.partial(v.object({ enabled: v.string(), 'artifact-import-allowed-roles': v.string() })),
        v.description('Repository tenancy feature properties'),
      ),
      'async-api': v.pipe(
        v.partial(
          v.object({
            'default-binding': v.string(),
            'endpoint-MQTT': v.string(),
            'endpoint-WS': v.string(),
            'endpoint-KAFKA': v.string(),
            'endpoint-AMQP': v.string(),
            'endpoint-NATS': v.string(),
            'endpoint-GOOGLEPUBSUB': v.string(),
            enabled: v.string(),
            frequencies: v.string(),
          }),
        ),
        v.description('Asynchronous feature properties'),
      ),
    }),
  ),
  v.description('Representation of optional features configuration used by Microcks server'),
  v.metadata({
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
  }),
)

export type FeaturesConfig = v.InferOutput<typeof FeaturesConfigSchema>

export const SnapshotUploadSchema = v.pipe(
  v.object({ file: v.pipe(v.file(), v.description('The repository snapshot file')) }),
  v.description('Upload of a repository snapshot file'),
)

export type SnapshotUpload = v.InferOutput<typeof SnapshotUploadSchema>

export const TrendSchema = v.pipe(
  v.picklist(['DOWN', 'LOW_DOWN', 'STABLE', 'LOW_UP', 'UP']),
  v.description('Evolution trend qualifier'),
)

export type Trend = v.InferOutput<typeof TrendSchema>

export const WeightedMetricValueSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Metric name or serie name')),
    weight: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Weight of this metric value (typically a percentage)'),
    ),
    value: v.pipe(v.pipe(v.number(), v.integer()), v.description('The value of this metric')),
  }),
  v.description('Value of a metric with an associated weight'),
)

export type WeightedMetricValue = v.InferOutput<typeof WeightedMetricValueSchema>

export const DailyInvocationStatisticSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of this statistic object')),
    day: v.pipe(
      v.string(),
      v.description('The day (formatted as yyyyMMdd string) represented by this statistic'),
    ),
    serviceName: v.pipe(
      v.string(),
      v.description('The name of the service this statistic is related to'),
    ),
    serviceVersion: v.pipe(
      v.string(),
      v.description('The version of the service this statistic is related to'),
    ),
    dailyCount: v.pipe(
      v.number(),
      v.description('The number of service mock invocations on this day'),
    ),
    hourlyCount: v.optional(
      v.pipe(
        v.looseObject({}),
        v.description(
          'The number of service mock invocations per hour of the day (keys range from 0 to 23)',
        ),
      ),
    ),
    minuteCount: v.optional(
      v.pipe(
        v.looseObject({}),
        v.description(
          'The number of service mock invocations per minute of the day (keys range from 0 to 1439)',
        ),
      ),
    ),
  }),
  v.description('The daily statistic of a service mock invocations'),
)

export type DailyInvocationStatistic = v.InferOutput<typeof DailyInvocationStatisticSchema>

export const TestConformanceMetricSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of coverage metric')),
    serviceId: v.pipe(
      v.string(),
      v.description('Unique identifier of the Service this metric is related to'),
    ),
    aggregationLabelValue: v.optional(
      v.pipe(v.string(), v.description('Value of the label used for metrics aggregation (if any)')),
    ),
    maxPossibleScore: v.pipe(
      v.number(),
      v.description(
        'Maximum conformance score that can be reached (depends on samples expresiveness)',
      ),
    ),
    currentScore: v.pipe(
      v.number(),
      v.description('Current test conformance score for the related Service'),
    ),
    lastUpdateDay: v.optional(
      v.pipe(v.string(), v.description('The day of latest score update (in yyyyMMdd format)')),
    ),
    latestTrend: v.optional(v.pipe(TrendSchema, v.description('Evolution trend of currentScore'))),
    latestScores: v.optional(
      v.pipe(
        v.record(v.string(), v.number()),
        v.description(
          'History of latest scores (key is date with format yyyyMMdd, value is score as double)',
        ),
      ),
    ),
  }),
  v.description(
    'Represents the test conformance metrics (current score, history and evolution trend) of a Service',
  ),
)

export type TestConformanceMetric = v.InferOutput<typeof TestConformanceMetricSchema>

export const CounterMapSchema = v.pipe(
  v.record(v.string(), v.number()),
  v.description('A generic map of counter'),
)

export type CounterMap = v.InferOutput<typeof CounterMapSchema>

export const TestResultSummarySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of TestResult')),
    testDate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp of creation date of this service'),
    ),
    serviceId: v.pipe(v.string(), v.description('Unique identifier of service tested')),
    success: v.pipe(v.boolean(), v.description('Flag telling if test is a success')),
  }),
  v.description('Represents the summary result of a Service or API test run by Microcks. '),
)

export type TestResultSummary = v.InferOutput<typeof TestResultSummarySchema>

export const TestResultSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of TestResult')),
    version: v.pipe(v.number(), v.description('Revision number of this test')),
    testNumber: v.pipe(
      v.number(),
      v.description('Incremental number for tracking number of tests of a service'),
    ),
    testDate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp of creation date of this service'),
    ),
    testedEndpoint: v.pipe(v.string(), v.description('Endpoint used during test')),
    serviceId: v.pipe(v.string(), v.description('Unique identifier of service tested')),
    elapsedTime: v.optional(
      v.pipe(v.number(), v.description('Elapsed time in milliseconds since test beginning')),
    ),
    success: v.pipe(v.boolean(), v.description('Flag telling if test is a success')),
    inProgress: v.pipe(v.boolean(), v.description('Flag telling is test is still in progress')),
    runnerType: v.pipe(TestRunnerTypeSchema, v.description('Runner used for this test')),
    testCaseResults: v.optional(
      v.pipe(
        v.array(TestCaseResultSchema),
        v.description('TestCase results associated to this test'),
      ),
    ),
    secretRef: v.optional(
      v.pipe(
        SecretRefSchema,
        v.description('The referrence of the Secret used for connecting to test endpoint'),
      ),
    ),
    operationHeaders: v.optional(
      v.pipe(OperationHeadersSchema, v.description('This test operations headers override')),
    ),
    timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum time (in milliseconds) to wait for this test ends'),
      ),
    ),
  }),
  v.description(
    'Represents the result of a Service or API test run by Microcks. Tests are related to a service and made of multiple test cases corresponding to each operations / actions composing service. Tests are run against a specific endpoint named testedEndpoint. It holds global markers telling if test still ran, is a success, how many times is has taken and so on ...',
  ),
)

export type TestResult = v.InferOutput<typeof TestResultSchema>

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
  content: { 'application/json': { schema: v.union([ServiceSchema, ServiceViewSchema]) } },
  description: '',
}

export const getServicesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ServiceSchema,
})

export const getServicesCountHandler = defineHandler({ response: CounterSchema })

export const getServicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      messages: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  response: v.union([ServiceSchema, ServiceViewSchema]),
})

export const deleteServicesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const putServicesIdOperationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ operationName: v.string() }),
  json: OperationOverrideDTOSchema,
})

export const putServicesIdMetadataHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: MetadataSchema,
})

export const getServicesLabelsHandler = defineHandler({ response: LabelsMapSchema })

export const getServicesSearchHandler = defineHandler({
  query: v.object({ queryMap: v.record(v.string(), v.string()) }),
  response: v.array(ServiceSchema),
})

export const postTestsHandler = defineHandler({
  json: TestRequestSchema,
  response: TestResultSchema,
})

export const getTestsServiceServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: v.array(TestResultSchema),
})

export const getTestsServiceServiceIdCountHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: CounterSchema,
})

export const getTestsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TestResultSchema,
})

export const getTestsIdMessagesTestCaseIdHandler = defineHandler({
  param: v.object({ id: v.string(), testCaseId: v.string() }),
  response: v.array(RequestResponsePairSchema),
})

export const postTestsIdTestCaseResultHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: TestCaseReturnDTOSchema,
  response: TestCaseResultSchema,
})

export const getTestsIdEventsTestCaseIdHandler = defineHandler({
  param: v.object({ id: v.string(), testCaseId: v.string() }),
  response: v.array(UnidirectionalEventSchema),
})

export const getJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
    }),
  ),
  response: v.array(ImportJobSchema),
})

export const postJobsHandler = defineHandler({ json: ImportJobSchema, response: ImportJobSchema })

export const getJobsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ImportJobSchema,
})

export const postJobsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ImportJobSchema,
  response: ImportJobSchema,
})

export const deleteJobsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const putJobsIdActivateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ImportJobSchema,
})

export const putJobsIdStartHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ImportJobSchema,
})

export const putJobsIdStopHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ImportJobSchema,
})

export const getJobsCountHandler = defineHandler({ response: CounterSchema })

export const postArtifactUploadHandler = defineHandler({
  query: v.object({
    mainArtifact: v.pipe(
      v.string(),
      v.metadata({ type: 'boolean' }),
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  form: ArtifactUploadSchema,
})

export const getSecretsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(SecretSchema),
})

export const postSecretsHandler = defineHandler({ json: SecretSchema, response: SecretSchema })

export const getSecretsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SecretSchema,
})

export const putSecretsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const deleteSecretsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getSecretsCountHandler = defineHandler({ response: CounterSchema })

export const getKeycloakConfigHandler = defineHandler({ response: KeycloakConfigSchema })

export const getResourcesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ResourceSchema,
})

export const getResourcesServiceServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: v.array(ResourceSchema),
})

export const getFeaturesConfigHandler = defineHandler({})

export const postImportHandler = defineHandler({ form: SnapshotUploadSchema })

export const getExportHandler = defineHandler({
  query: v.object({
    serviceIds: v.pipe(
      v.unknown(),
      v.metadata({ type: 'array', items: { type: 'string' } }),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.file(),
})

export const getMetricsInvocationsGlobalHandler = defineHandler({
  query: v.partial(v.object({ day: v.string() })),
  response: DailyInvocationStatisticSchema,
})

export const getMetricsConformanceAggregateHandler = defineHandler({
  response: v.array(WeightedMetricValueSchema),
})

export const getMetricsConformanceServiceServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: TestConformanceMetricSchema,
})

export const getMetricsInvocationsTopHandler = defineHandler({
  query: v.partial(
    v.object({
      day: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(DailyInvocationStatisticSchema),
})

export const getMetricsInvocationsServiceNameServiceVersionHandler = defineHandler({
  param: v.object({ serviceName: v.string(), serviceVersion: v.string() }),
  query: v.partial(v.object({ day: v.string() })),
  response: DailyInvocationStatisticSchema,
})

export const getMetricsInvocationsGlobalLatestHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CounterMapSchema,
})

export const getMetricsTestsLatestHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TestResultSummarySchema),
})

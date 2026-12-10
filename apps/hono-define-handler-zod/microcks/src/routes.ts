import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TestStepResultSchema = z
  .looseObject({
    success: z.boolean().meta({ description: 'Flag telling if test case is a success' }),
    elapsedTime: z
      .number()
      .meta({ description: 'Elapsed time in milliseconds since the test step beginning' })
      .exactOptional(),
    requestName: z
      .string()
      .meta({ description: 'Name of request this test step is bound to' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error message that may be associated to this test step' })
      .exactOptional(),
    eventMessageName: z
      .string()
      .meta({ description: 'Name of event this test step is bound to' })
      .exactOptional(),
  })
  .refine((val) => ['elapsedTome'].every((key) => Object.hasOwn(val, key)))
  .meta({
    description:
      'TestStepResult is an entity embedded within TestCaseResult. They are created for each request associated with an operation / action of a microservice.',
  })

export type TestStepResult = z.infer<typeof TestStepResultSchema>

export const TestCaseResultSchema = z
  .object({
    success: z.boolean().meta({ description: 'Flag telling if test case is a success' }),
    elapsedTime: z
      .number()
      .meta({ description: 'Elapsed time in milliseconds since the test case beginning' }),
    operationName: z.string().meta({ description: 'Name of operation this test case is bound to' }),
    testStepResults: z
      .array(TestStepResultSchema)
      .meta({ description: 'Test steps associated to this test case' })
      .exactOptional(),
  })
  .meta({
    description:
      'Companion objects for TestResult. Each TestCaseResult correspond to a particuliar service operation / action reference by the operationName field. TestCaseResults owns a collection of TestStepResults (one for every request associated to service operation / action).',
  })

export type TestCaseResult = z.infer<typeof TestCaseResultSchema>

export const ServiceRefSchema = z
  .object({
    serviceId: z.string().meta({ description: 'Unique reference of a Service' }),
    name: z.string().meta({ description: 'The Service name' }),
    version: z.string().meta({ description: 'The Service version' }),
  })
  .meta({ description: 'Lightweight reference of an existing Service' })

export type ServiceRef = z.infer<typeof ServiceRefSchema>

export const SecretRefSchema = z
  .object({
    secretId: z.string().meta({ description: 'Unique identifier or referenced Secret' }),
    name: z.string().meta({ description: 'Distinct name of the referenced Secret' }),
  })
  .meta({
    description: 'Lightweight reference for an existing Secret',
    examples: ['{\n    "secretId": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal"\n}'],
  })

export type SecretRef = z.infer<typeof SecretRefSchema>

export const SecretSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of Secret' }).exactOptional(),
    name: z.string().meta({ description: 'Unique distinct name of Secret' }),
    username: z.string().exactOptional(),
    password: z.string().exactOptional(),
    token: z.string().exactOptional(),
    tokenHeader: z.string().exactOptional(),
    caCertPem: z.string().exactOptional(),
    description: z.string().meta({ description: 'Description of this Secret' }),
  })
  .meta({
    description:
      'A Secret allows grouping informations on how to access a restricted resource such as a repsoitory URL. Secrets are typically used by ImpoortJobs.',
    examples: [
      '{\n    "id": "5be58fb51ed744d1b87481bd",\n    "name": "Gogs internal",\n    "description": "Gogs internal corporate repository",\n    "username": "team",\n    "password": "team",\n    "caCertPem": "-----BEGIN CERTIFICATE-----\\nMIIC6jCCAdKgAwIBAgIBATANBgkqhkiG9w0BAQsFADAmMSQwIgYDVQQDDBtvcGVu\\nc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIwHhcNMTgwNzE4MTA0ODIyWhcNMjMwNzE3\\nMTA0ODIzWjAmMSQwIgYDVQQDDBtvcGVuc2hpZnQtc2lnbmVyQDE1MzE5MTA5MDIw\\nggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCyaP1jlpnm8WpfCSnUa8Qt\\nhdUynOLLgElUtpWoW25wB9tO2ZmEj+fVsTyzEsW8+nfXXfRsBEzPm2ze9uEMTPTB\\nAY0k7DbLZfjmF1lCckUvvh1rR/8hoPuXETjXUuOdtm7gRHTOxLQyH2Qi/q0DYJAn\\nprKyRCLa35pRnykL6v4bHkqFnqDEho63i29XHhm2703moh4YCl1iYa2Rh6D44cjn\\n8lBCq6o7zoZSmc/aBamRkQrfZYcolR8OUtDS4oEB0zMftmea2ycashsLEMB+Cq4r\\n64NI2QM7qOxdTuXsDivHfLl7RTuWEOozGaJXoiPaGU/3d/KnY0gKJ2TC1KXt6Xjn\\nAgMBAAGjIzAhMA4GA1UdDwEB/wQEAwICpDAPBgNVHRMBAf8EBTADAQH/MA0GCSqG\\nSIb3DQEBCwUAA4IBAQCeUmxfUzw0VAFG6HvVYIsfvumiIvsSWmclGIZqNJyfMHFD\\nMy6xzPRNNfWe5aumGTJsuIzuXfDRcdO7KmH1d2/5brkvWpxp6svVrYPvcoXjl4VN\\nQR2mv5Di4KHfiiwvP3eeewjUZj+uREGqX2fcbJPHTPy32Kpb0H8Uy09BklhjC7QP\\ngRAGexPhU1oBL/CoOwbHKcQ6dxs/y1SxzI8gXEtec4z62CroI13iT7U0UjSqFBE4\\nKfrJombfz0d68781Z40ll+8my251ZNfbLBhQ3UHW0JnkBEQkE1aBorUoj2iakYvx\\nA2qZh+8q2b8MwMb2YsQ0dlxKd6c4tN3lmMnO4bnd\\n-----END CERTIFICATE-----"\n}',
    ],
  })

export type Secret = z.infer<typeof SecretSchema>

export const TestCaseReturnDTOSchema = z.object({
  operationName: z.string().meta({ description: 'Name of related operation for this TestCase' }),
})

export type TestCaseReturnDTO = z.infer<typeof TestCaseReturnDTOSchema>

export const HeaderSchema = z
  .object({
    name: z.string().meta({ description: 'Unique distinct name of this Header' }),
    values: z.array(z.string()).meta({ description: 'Values for this Header' }),
  })
  .meta({ description: 'Transport headers for both Requests and Responses' })

export type Header = z.infer<typeof HeaderSchema>

export const RequestSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of Request' }).exactOptional(),
    name: z.string().meta({ description: 'Unique distinct name of this Request' }),
    content: z.string().meta({ description: 'Body content for this request' }).exactOptional(),
    operationId: z
      .string()
      .meta({ description: 'Identifier of Operation this Request is associated to' }),
    testCaseId: z
      .string()
      .meta({
        description: 'Unique identifier of TestCase this Request is attached (in case of a test)',
      })
      .exactOptional(),
    headers: z
      .array(HeaderSchema)
      .meta({ description: 'Headers for this Request' })
      .exactOptional(),
  })
  .meta({ description: 'A mock invocation or test request' })

export type Request = z.infer<typeof RequestSchema>

export const ResponseSchema = z
  .object({
    operationId: z
      .string()
      .meta({ description: 'Identifier of Operation this Response is associated to' }),
    content: z.string().meta({ description: 'Body content of this Response' }).exactOptional(),
    id: z.string().meta({ description: 'Unique identifier of Response' }).exactOptional(),
    name: z.string().meta({ description: 'Unique distinct name of this Response' }),
    testCaseId: z
      .string()
      .meta({
        description: 'Unique identifier of TestCase this Response is attached (in case of a test)',
      })
      .exactOptional(),
    headers: z
      .array(HeaderSchema)
      .meta({ description: 'Headers for this Response' })
      .exactOptional(),
  })
  .meta({ description: 'A mock invocation or test response' })

export type Response = z.infer<typeof ResponseSchema>

export const EventMessageSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of this message' }),
    mediaType: z.string().meta({ description: 'Content type of message' }),
    name: z.string().meta({ description: 'Unique distinct name of this message' }).exactOptional(),
    content: z.string().meta({ description: 'Body content for this message' }).exactOptional(),
    operationId: z
      .string()
      .meta({ description: 'Identifier of Operation this message is associated to' })
      .exactOptional(),
    testCaseId: z
      .string()
      .meta({
        description: 'Unique identifier of TestCase this message is attached (in case of a test)',
      })
      .exactOptional(),
    headers: z
      .array(HeaderSchema)
      .meta({ description: 'Headers for this message' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type EventMessage = z.infer<typeof EventMessageSchema>

export const TestReturnSchema = z
  .object({
    code: z.int().meta({ description: 'Return code for test (0 means Success, 1 means Failure)' }),
    elapsedTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Elapsed time in milliseconds' }),
    message: z.string().meta({ description: 'Error message if any' }).exactOptional(),
    request: RequestSchema.meta({ description: 'Request sent for this test' }).exactOptional(),
    response: ResponseSchema.meta({
      description: 'Response returned for this test',
    }).exactOptional(),
    eventMessage: EventMessageSchema.meta({
      description: 'Event Message received for this test',
    }).exactOptional(),
  })
  .meta({ description: 'TestReturn is used for wrapping the return code of a test step execution' })

export type TestReturn = z.infer<typeof TestReturnSchema>

export const KeycloakConfigSchema = z
  .object({
    realm: z.string().meta({ description: 'Authentication realm name' }),
    'auth-server-url': z.string().meta({ description: 'SSO Server authentication url' }),
    'public-client': z
      .boolean()
      .meta({ description: 'Name of public-client that can be used for requesting OAuth token' }),
    'ssl-required': z
      .enum(['none', 'external'])
      .meta({ description: 'SSL certificates requirements' }),
    resource: z
      .string()
      .meta({ description: 'Name of Keycloak resource/application used on client side' }),
    enabled: z
      .boolean()
      .meta({ description: 'Whether Keycloak authentification and usage is enabled' }),
  })
  .meta({ description: 'Representation of Keycloak / SSO configuration used by Microcks server' })

export type KeycloakConfig = z.infer<typeof KeycloakConfigSchema>

export const AbstractExchangeSchema = z
  .object({
    type: z
      .enum(['reqRespPair', 'unidirEvent'])
      .meta({ description: 'Discriminant type for identifying kind of exchange' }),
  })
  .meta({ description: 'Abstract bean representing a Service or API Exchange.' })

export type AbstractExchange = z.infer<typeof AbstractExchangeSchema>

export const RequestResponsePairSchema = z
  .intersection(
    z.object({
      request: RequestSchema.meta({ description: 'The request part of the pair' }),
      response: ResponseSchema.meta({ description: 'The Response part of the pair' }),
    }),
    AbstractExchangeSchema,
  )
  .meta({ description: 'Request associated with corresponding Response' })

export type RequestResponsePair = z.infer<typeof RequestResponsePairSchema>

export const ParameterConstraintSchema = z
  .object({
    name: z.string().meta({ description: 'Parameter name' }),
    required: z
      .boolean()
      .meta({ description: "Whether it's a required constraint" })
      .exactOptional(),
    recopy: z.boolean().meta({ description: "Whether it's a recopy constraint" }).exactOptional(),
    mustMatchRegexp: z
      .string()
      .meta({ description: "Whether it's a regular expression matching constraint" })
      .exactOptional(),
    in: z
      .enum(['path', 'query', 'header'])
      .meta({ description: 'Parameter location' })
      .exactOptional(),
  })
  .meta({
    description:
      'Companion object for Operation that may be used to express constraints on request parameters',
  })

export type ParameterConstraint = z.infer<typeof ParameterConstraintSchema>

export const OperationOverrideDTOSchema = z
  .object({
    dispatcher: z
      .string()
      .meta({ description: 'Type of dispatcher to apply for this operation' })
      .exactOptional(),
    dispatcherRules: z
      .string()
      .meta({ description: 'Rules of dispatcher for this operation' })
      .exactOptional(),
    defaultDelay: z
      .int()
      .meta({
        description: 'Default delay in milliseconds to apply to mock responses on this operation',
      })
      .exactOptional(),
    parameterConstraints: z
      .array(ParameterConstraintSchema)
      .meta({ description: 'Constraints that may apply to incoming parameters on this operation' })
      .exactOptional(),
  })
  .meta({ description: 'Data Transfer object for grouping the mutable properties of an Operation' })

export type OperationOverrideDTO = z.infer<typeof OperationOverrideDTOSchema>

export const MetadataSchema = z
  .object({
    createdOn: z.int().meta({ description: 'Creation date of attached object' }),
    lastUpdate: z.int().meta({ description: 'Last update of attached object' }),
    annotations: z
      .record(z.string(), z.string())
      .meta({ description: 'Annotations of attached object' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels put on attached object' })
      .exactOptional(),
  })
  .meta({
    description:
      'Commodity object for holding metadata on any entity. This object is inspired by Kubernetes metadata.',
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const StringArraySchema = z
  .array(z.string())
  .meta({ description: 'A simple array of String' })

export type StringArray = z.infer<typeof StringArraySchema>

export const LabelsMapSchema = z
  .record(z.string(), StringArraySchema)
  .meta({
    description:
      'A map which keys are already used labels keys and values are already used values for this key',
  })

export type LabelsMap = z.infer<typeof LabelsMapSchema>

export const UnidirectionalEventSchema = z
  .intersection(
    z.object({
      eventMessage: EventMessageSchema.meta({
        description: 'Asynchronous message for this unidirectional event',
      }),
    }),
    AbstractExchangeSchema,
  )
  .meta({ description: 'Representation of an unidirectional exchange as an event message' })

export type UnidirectionalEvent = z.infer<typeof UnidirectionalEventSchema>

export const ExchangeSchema = z
  .xor([
    z.intersection(RequestResponsePairSchema, z.object({ type: z.literal('reqRespPair') })),
    z.intersection(UnidirectionalEventSchema, z.object({ type: z.literal('unidirEvent') })),
  ])
  .meta({
    description:
      'Abstract representation of a Service or API exchange type (request/response, event based, ...)',
  })

export type Exchange = z.infer<typeof ExchangeSchema>

export const MessageArraySchema = z
  .array(ExchangeSchema)
  .meta({ description: 'Array of Message for Service operations' })

export type MessageArray = z.infer<typeof MessageArraySchema>

export const BindingSchema = z
  .object({
    type: z
      .enum(['KAFKA', 'MQTT', 'WS', 'AMQP', 'NATS', 'GOOGLEPUBSUB'])
      .meta({ description: 'Protocol binding identifier' }),
    keyType: z.string().meta({ description: 'Type of key for Kafka messages' }).exactOptional(),
    destinationType: z
      .string()
      .meta({ description: 'Type of destination for asynchronous messages of this operation' })
      .exactOptional(),
    destinationName: z
      .string()
      .meta({ description: 'Name of destination for asynchronous messages of this operation' }),
    qoS: z
      .string()
      .meta({ description: 'Quality of Service attribute for MQTT binding' })
      .exactOptional(),
    persistent: z
      .boolean()
      .meta({ description: 'Persistent attribute for MQTT binding' })
      .exactOptional(),
    method: z.string().meta({ description: 'HTTP method for WebSocket binding' }).exactOptional(),
  })
  .meta({ description: 'Protocol binding details for asynchronous operations' })

export type Binding = z.infer<typeof BindingSchema>

export const OperationSchema = z
  .object({
    name: z.string().meta({ description: 'Unique name of this Operation within Service scope' }),
    method: z.string().meta({ description: 'Represents transport method' }),
    inputName: z
      .string()
      .meta({ description: 'Name of input parameters in case of Xml based Service' })
      .exactOptional(),
    outputName: z
      .string()
      .meta({ description: 'Name of output parameters in case of Xml based Service' })
      .exactOptional(),
    dispatcher: z
      .string()
      .meta({ description: 'Dispatcher strategy used for mocks' })
      .exactOptional(),
    dispatcherRules: z
      .string()
      .meta({ description: 'DispatcherRules used for mocks' })
      .exactOptional(),
    defaultDelay: z
      .number()
      .meta({ description: 'Default response time delay for mocks' })
      .exactOptional(),
    resourcePaths: z
      .array(z.string())
      .meta({ description: 'Paths the mocks endpoints are mapped on' })
      .exactOptional(),
    parameterContraints: z
      .array(ParameterConstraintSchema)
      .meta({ description: 'Contraints that may apply to mock invocatino on this operation' })
      .exactOptional(),
    bindings: z
      .record(z.string(), BindingSchema)
      .meta({ description: 'Map of protocol binding details for this operation' })
      .exactOptional(),
  })
  .meta({ description: 'An Operation of a Service or API' })

export type Operation = z.infer<typeof OperationSchema>

export const ServiceSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for this Service or API' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Distinct name for this Service or API (maybe shared among many versions)',
      }),
    version: z.string().meta({ description: 'Distinct version for a named Service or API' }),
    type: z
      .enum(['REST', 'SOAP_HTTP', 'GENERIC_REST', 'GENERIC_EVENT', 'EVENT', 'GRPC', 'GRAPHQL'])
      .meta({ description: 'Service or API Type' }),
    operations: z
      .array(OperationSchema)
      .meta({ description: 'Set of Operations for Service or API' })
      .exactOptional(),
    xmlNS: z
      .string()
      .meta({ description: 'Associated Xml Namespace in case of Xml based Service' })
      .exactOptional(),
    metadata: MetadataSchema.meta({ description: 'Metadata of Service' }).exactOptional(),
  })
  .meta({
    description: 'Represents a Service or API definition as registred into Microcks repository',
  })

export type Service = z.infer<typeof ServiceSchema>

export const ServiceViewSchema = z
  .object({
    service: ServiceSchema.meta({ description: 'Wrapped service description' }),
    messagesMap: z
      .record(z.string(), MessageArraySchema)
      .meta({
        description:
          'Map of messages for this Service. Keys are operation name, values are array of messages for this operation',
      }),
  })
  .meta({ description: 'Aggregate bean for grouping a Service an its messages pairs' })

export type ServiceView = z.infer<typeof ServiceViewSchema>

export const TestRunnerTypeSchema = z
  .enum([
    'HTTP',
    'SOAP_HTTP',
    'SOAP_UI',
    'POSTMAN',
    'OPEN_API_SCHEMA',
    'ASYNC_API_SCHEMA',
    'GRPC_PROTOBUF',
    'GRAPHQL_SCHEMA',
  ])
  .meta({
    description:
      'Type of test strategy (different strategies are implemented by different runners)',
  })

export type TestRunnerType = z.infer<typeof TestRunnerTypeSchema>

export const HeaderDTOSchema = z
  .object({
    name: z.string().meta({ description: 'Unique distinct name of this Header' }),
    values: z.string().meta({ description: 'Values for this header (comma separated strings)' }),
  })
  .meta({ description: 'Data Transfert Object for headers of both Requests and Responses' })

export type HeaderDTO = z.infer<typeof HeaderDTOSchema>

export const OperationHeadersSchema = z
  .record(z.string(), z.array(HeaderDTOSchema))
  .meta({
    description:
      'Specification of additional headers for a Service/API operations. Keys are operation name or "globals" (if header applies to all), values are Header objects DTO.',
  })

export type OperationHeaders = z.infer<typeof OperationHeadersSchema>

export const TestRequestSchema = z
  .object({
    serviceId: z.string().meta({ description: 'Unique identifier of service to test' }),
    testEndpoint: z.string().meta({ description: 'Endpoint to test for this service' }),
    runnerType: TestRunnerTypeSchema.meta({ description: 'Runner used for this test' }),
    timeout: z
      .int()
      .meta({ description: 'The maximum time (in milliseconds) to wait for this test ends' }),
    filteredOperations: z
      .array(z.string())
      .meta({ description: 'A restriction on service operations to test' })
      .exactOptional(),
    operationHeaders: OperationHeadersSchema.meta({
      description: 'This test operations headers override',
    }).exactOptional(),
    secretName: z
      .string()
      .meta({ description: 'The name of Secret to use for connecting the test endpoint' })
      .exactOptional(),
  })
  .meta({
    description: 'Test request is a minimalist wrapper for requesting the launch of a new test',
  })

export type TestRequest = z.infer<typeof TestRequestSchema>

export const ResourceTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Types of managed resources for Services or APIs' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResourceSchema = z
  .object({
    id: z.string().meta({ description: 'Uniquer identifier of this Service or API Resource' }),
    name: z
      .string()
      .meta({ description: 'Unique name/business identifier for this Service or API resource' }),
    content: z.string().meta({ description: 'String content of this resource' }),
    type: ResourceTypeSchema.meta({ description: 'Type of this Service or API resource' }),
    serviceId: z
      .string()
      .meta({
        description: 'Unique identifier of the Servoce or API this resource is attached to',
      }),
    path: z
      .string()
      .meta({ description: 'Relatvie path of this resource regarding main resource' })
      .exactOptional(),
    sourceArtifact: z
      .string()
      .meta({ description: 'Short name of the artifact this resource was extracted from' })
      .exactOptional(),
  })
  .meta({
    description: 'Resource represents a Service or API artifacts such as specification, contract',
  })

export type Resource = z.infer<typeof ResourceSchema>

export const ImportJobSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of ImportJob' }).exactOptional(),
    name: z.string().meta({ description: 'Unique distinct name of this ImportJob' }),
    repositoryUrl: z.string().meta({ description: 'URL of mocks and tests repository artifact' }),
    repositoryDisableSSLValidation: z
      .boolean()
      .meta({
        description: 'Whether to disable SSL certificate verification when checking repository',
      })
      .exactOptional(),
    frequency: z.string().meta({ description: 'Reserved for future usage' }).exactOptional(),
    createdDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation date for this ImportJob' })
      .exactOptional(),
    lastImportDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date last import was done' })
      .exactOptional(),
    lastImportError: z
      .string()
      .meta({ description: 'Error message of last import (if any)' })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Whether this ImportJob is active (ie. scheduled for execution)' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
      })
      .exactOptional(),
    serviceRefs: z
      .array(ServiceRefSchema)
      .meta({ description: 'References of Services discovered when checking repository' })
      .exactOptional(),
    metadata: MetadataSchema.meta({ description: 'Metadata of ImportJob' }).exactOptional(),
    secretRef: SecretRefSchema.meta({
      description: 'Reference of a Secret to used when checking repository',
    }).exactOptional(),
    mainArtifact: z
      .boolean()
      .meta({
        description:
          'Flag telling if considered as primary or secondary artifact. Default to `true`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An ImportJob allow defining a repository artifact to poll for discovering Services and APIs mocks and tests',
  })

export type ImportJob = z.infer<typeof ImportJobSchema>

export const ArtifactUploadSchema = z
  .object({ file: z.file().meta({ description: 'The artifact to upload' }) })
  .meta({
    description:
      'Artifact to be imported by Microcks.\nThis structure represents a mime-multipart file upload (as specified here: https://swagger.io/docs/specification/describing-request-body/file-upload/)',
  })

export type ArtifactUpload = z.infer<typeof ArtifactUploadSchema>

export const CounterSchema = z
  .object({
    counter: z
      .int32()
      .meta({ description: 'Number of items in a resource collection' })
      .exactOptional(),
  })
  .meta({ description: 'A simple Counter type.', examples: ['{\n    "counter": 12\n}'] })

export type Counter = z.infer<typeof CounterSchema>

export const FeaturesConfigSchema = z
  .looseObject({
    'repository-filter': z
      .object({
        'label-label': z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        'label-list': z.string().exactOptional(),
        'label-key': z.string().exactOptional(),
      })
      .meta({ description: 'Repository filtering feature properties' })
      .exactOptional(),
    'microcks-hub': z
      .object({
        'allowed-roles': z.string().exactOptional(),
        endpoint: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
      })
      .meta({ description: 'Microcks Hub feature properties' })
      .exactOptional(),
    'repository-tenancy': z
      .object({
        enabled: z.string().exactOptional(),
        'artifact-import-allowed-roles': z.string().exactOptional(),
      })
      .meta({ description: 'Repository tenancy feature properties' })
      .exactOptional(),
    'async-api': z
      .object({
        'default-binding': z.string().exactOptional(),
        'endpoint-MQTT': z.string().exactOptional(),
        'endpoint-WS': z.string().exactOptional(),
        'endpoint-KAFKA': z.string().exactOptional(),
        'endpoint-AMQP': z.string().exactOptional(),
        'endpoint-NATS': z.string().exactOptional(),
        'endpoint-GOOGLEPUBSUB': z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        frequencies: z.string().exactOptional(),
      })
      .meta({ description: 'Asynchronous feature properties' })
      .exactOptional(),
  })
  .meta({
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
  })

export type FeaturesConfig = z.infer<typeof FeaturesConfigSchema>

export const SnapshotUploadSchema = z
  .object({ file: z.file().meta({ description: 'The repository snapshot file' }) })
  .meta({ description: 'Upload of a repository snapshot file' })

export type SnapshotUpload = z.infer<typeof SnapshotUploadSchema>

export const TrendSchema = z
  .enum(['DOWN', 'LOW_DOWN', 'STABLE', 'LOW_UP', 'UP'])
  .meta({ description: 'Evolution trend qualifier' })

export type Trend = z.infer<typeof TrendSchema>

export const WeightedMetricValueSchema = z
  .object({
    name: z.string().meta({ description: 'Metric name or serie name' }),
    weight: z.int().meta({ description: 'Weight of this metric value (typically a percentage)' }),
    value: z.int().meta({ description: 'The value of this metric' }),
  })
  .meta({ description: 'Value of a metric with an associated weight' })

export type WeightedMetricValue = z.infer<typeof WeightedMetricValueSchema>

export const DailyInvocationStatisticSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of this statistic object' }),
    day: z
      .string()
      .meta({
        description: 'The day (formatted as yyyyMMdd string) represented by this statistic',
      }),
    serviceName: z
      .string()
      .meta({ description: 'The name of the service this statistic is related to' }),
    serviceVersion: z
      .string()
      .meta({ description: 'The version of the service this statistic is related to' }),
    dailyCount: z
      .number()
      .meta({ description: 'The number of service mock invocations on this day' }),
    hourlyCount: z
      .looseObject({})
      .meta({
        description:
          'The number of service mock invocations per hour of the day (keys range from 0 to 23)',
      })
      .exactOptional(),
    minuteCount: z
      .looseObject({})
      .meta({
        description:
          'The number of service mock invocations per minute of the day (keys range from 0 to 1439)',
      })
      .exactOptional(),
  })
  .meta({ description: 'The daily statistic of a service mock invocations' })

export type DailyInvocationStatistic = z.infer<typeof DailyInvocationStatisticSchema>

export const TestConformanceMetricSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of coverage metric' }),
    serviceId: z
      .string()
      .meta({ description: 'Unique identifier of the Service this metric is related to' }),
    aggregationLabelValue: z
      .string()
      .meta({ description: 'Value of the label used for metrics aggregation (if any)' })
      .exactOptional(),
    maxPossibleScore: z
      .number()
      .meta({
        description:
          'Maximum conformance score that can be reached (depends on samples expresiveness)',
      }),
    currentScore: z
      .number()
      .meta({ description: 'Current test conformance score for the related Service' }),
    lastUpdateDay: z
      .string()
      .meta({ description: 'The day of latest score update (in yyyyMMdd format)' })
      .exactOptional(),
    latestTrend: TrendSchema.meta({
      description: 'Evolution trend of currentScore',
    }).exactOptional(),
    latestScores: z
      .record(z.string(), z.number())
      .meta({
        description:
          'History of latest scores (key is date with format yyyyMMdd, value is score as double)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the test conformance metrics (current score, history and evolution trend) of a Service',
  })

export type TestConformanceMetric = z.infer<typeof TestConformanceMetricSchema>

export const CounterMapSchema = z
  .record(z.string(), z.number())
  .meta({ description: 'A generic map of counter' })

export type CounterMap = z.infer<typeof CounterMapSchema>

export const TestResultSummarySchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of TestResult' }),
    testDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of creation date of this service' }),
    serviceId: z.string().meta({ description: 'Unique identifier of service tested' }),
    success: z.boolean().meta({ description: 'Flag telling if test is a success' }),
  })
  .meta({ description: 'Represents the summary result of a Service or API test run by Microcks. ' })

export type TestResultSummary = z.infer<typeof TestResultSummarySchema>

export const TestResultSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of TestResult' }),
    version: z.number().meta({ description: 'Revision number of this test' }),
    testNumber: z
      .number()
      .meta({ description: 'Incremental number for tracking number of tests of a service' }),
    testDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of creation date of this service' }),
    testedEndpoint: z.string().meta({ description: 'Endpoint used during test' }),
    serviceId: z.string().meta({ description: 'Unique identifier of service tested' }),
    elapsedTime: z
      .number()
      .meta({ description: 'Elapsed time in milliseconds since test beginning' })
      .exactOptional(),
    success: z.boolean().meta({ description: 'Flag telling if test is a success' }),
    inProgress: z.boolean().meta({ description: 'Flag telling is test is still in progress' }),
    runnerType: TestRunnerTypeSchema.meta({ description: 'Runner used for this test' }),
    testCaseResults: z
      .array(TestCaseResultSchema)
      .meta({ description: 'TestCase results associated to this test' })
      .exactOptional(),
    secretRef: SecretRefSchema.meta({
      description: 'The referrence of the Secret used for connecting to test endpoint',
    }).exactOptional(),
    operationHeaders: OperationHeadersSchema.meta({
      description: 'This test operations headers override',
    }).exactOptional(),
    timeout: z
      .int()
      .meta({ description: 'The maximum time (in milliseconds) to wait for this test ends' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the result of a Service or API test run by Microcks. Tests are related to a service and made of multiple test cases corresponding to each operations / actions composing service. Tests are run against a specific endpoint named testedEndpoint. It holds global markers telling if test still ran, is a success, how many times is has taken and so on ...',
  })

export type TestResult = z.infer<typeof TestResultSchema>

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
  content: { 'application/json': { schema: z.xor([ServiceSchema, ServiceViewSchema]) } },
  description: '',
}

export const getServicesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ServiceSchema,
})

export const getServicesCountHandler = defineHandler({ response: CounterSchema })

export const getServicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ messages: z.stringbool().exactOptional() }),
  response: z.xor([ServiceSchema, ServiceViewSchema]),
})

export const deleteServicesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const putServicesIdOperationHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ operationName: z.string() }),
  json: OperationOverrideDTOSchema,
})

export const putServicesIdMetadataHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: MetadataSchema,
})

export const getServicesLabelsHandler = defineHandler({ response: LabelsMapSchema })

export const getServicesSearchHandler = defineHandler({
  query: z.object({ queryMap: z.record(z.string(), z.string()) }),
  response: z.array(ServiceSchema),
})

export const postTestsHandler = defineHandler({
  json: TestRequestSchema,
  response: TestResultSchema,
})

export const getTestsServiceServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: z.array(TestResultSchema),
})

export const getTestsServiceServiceIdCountHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: CounterSchema,
})

export const getTestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TestResultSchema,
})

export const getTestsIdMessagesTestCaseIdHandler = defineHandler({
  param: z.object({ id: z.string(), testCaseId: z.string() }),
  response: z.array(RequestResponsePairSchema),
})

export const postTestsIdTestCaseResultHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: TestCaseReturnDTOSchema,
  response: TestCaseResultSchema,
})

export const getTestsIdEventsTestCaseIdHandler = defineHandler({
  param: z.object({ id: z.string(), testCaseId: z.string() }),
  response: z.array(UnidirectionalEventSchema),
})

export const getJobsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: z.array(ImportJobSchema),
})

export const postJobsHandler = defineHandler({ json: ImportJobSchema, response: ImportJobSchema })

export const getJobsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ImportJobSchema,
})

export const postJobsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ImportJobSchema,
  response: ImportJobSchema,
})

export const deleteJobsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const putJobsIdActivateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ImportJobSchema,
})

export const putJobsIdStartHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ImportJobSchema,
})

export const putJobsIdStopHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ImportJobSchema,
})

export const getJobsCountHandler = defineHandler({ response: CounterSchema })

export const postArtifactUploadHandler = defineHandler({
  query: z.object({ mainArtifact: z.stringbool() }),
  form: ArtifactUploadSchema,
})

export const getSecretsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(SecretSchema),
})

export const postSecretsHandler = defineHandler({ json: SecretSchema, response: SecretSchema })

export const getSecretsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SecretSchema,
})

export const putSecretsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const deleteSecretsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getSecretsCountHandler = defineHandler({ response: CounterSchema })

export const getKeycloakConfigHandler = defineHandler({ response: KeycloakConfigSchema })

export const getResourcesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ResourceSchema,
})

export const getResourcesServiceServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: z.array(ResourceSchema),
})

export const getFeaturesConfigHandler = defineHandler({})

export const postImportHandler = defineHandler({ form: SnapshotUploadSchema })

export const getExportHandler = defineHandler({
  query: z.object({
    serviceIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.file(),
})

export const getMetricsInvocationsGlobalHandler = defineHandler({
  query: z.object({ day: z.string().exactOptional() }),
  response: DailyInvocationStatisticSchema,
})

export const getMetricsConformanceAggregateHandler = defineHandler({
  response: z.array(WeightedMetricValueSchema),
})

export const getMetricsConformanceServiceServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: TestConformanceMetricSchema,
})

export const getMetricsInvocationsTopHandler = defineHandler({
  query: z.object({
    day: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(DailyInvocationStatisticSchema),
})

export const getMetricsInvocationsServiceNameServiceVersionHandler = defineHandler({
  param: z.object({ serviceName: z.string(), serviceVersion: z.string() }),
  query: z.object({ day: z.string().exactOptional() }),
  response: DailyInvocationStatisticSchema,
})

export const getMetricsInvocationsGlobalLatestHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CounterMapSchema,
})

export const getMetricsTestsLatestHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(TestResultSummarySchema),
})

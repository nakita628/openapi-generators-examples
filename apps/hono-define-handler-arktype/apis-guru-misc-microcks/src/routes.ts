import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AbstractExchangeSchema = type({
  type: type("'reqRespPair' | 'unidirEvent'").describe(
    'Discriminant type for identifying kind of exchange',
  ),
}).describe('Abstract bean representing a Service or API Exchange.')

export type AbstractExchange = typeof AbstractExchangeSchema.infer

export const ArtifactUploadSchema = type({
  file: type('File').describe('The artifact to upload'),
}).describe(
  'Artifact to be imported by Microcks.\nThis structure represents a mime-multipart file upload (as specified here: https://swagger.io/docs/specification/describing-request-body/file-upload/)',
)

export type ArtifactUpload = typeof ArtifactUploadSchema.infer

export const BindingSchema = type({
  destinationName: type('string').describe(
    'Name of destination for asynchronous messages of this operation',
  ),
  'destinationType?': type('string').describe(
    'Type of destination for asynchronous messages of this operation',
  ),
  'keyType?': type('string').describe('Type of key for Kafka messages'),
  'method?': type('string').describe('HTTP method for WebSocket binding'),
  'persistent?': type('boolean').describe('Persistent attribute for MQTT binding'),
  'qoS?': type('string').describe('Quality of Service attribute for MQTT binding'),
  type: type("'KAFKA' | 'MQTT' | 'WS' | 'AMQP' | 'NATS' | 'GOOGLEPUBSUB'").describe(
    'Protocol binding identifier',
  ),
}).describe('Protocol binding details for asynchronous operations')

export type Binding = typeof BindingSchema.infer

export const CounterSchema = type({
  'counter?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items in a resource collection',
  ),
}).describe('A simple Counter type.')

export type Counter = typeof CounterSchema.infer

export const CounterMapSchema = type({ '[string]': 'number' }).describe('A generic map of counter')

export type CounterMap = typeof CounterMapSchema.infer

export const DailyInvocationStatisticSchema = type({
  dailyCount: type('number').describe('The number of service mock invocations on this day'),
  day: type('string').describe(
    'The day (formatted as yyyyMMdd string) represented by this statistic',
  ),
  'hourlyCount?': type('unknown').describe(
    'The number of service mock invocations per hour of the day (keys range from 0 to 23)',
  ),
  id: type('string').describe('Unique identifier of this statistic object'),
  'minuteCount?': type('unknown').describe(
    'The number of service mock invocations per minute of the day (keys range from 0 to 1439)',
  ),
  serviceName: type('string').describe('The name of the service this statistic is related to'),
  serviceVersion: type('string').describe(
    'The version of the service this statistic is related to',
  ),
}).describe('The daily statistic of a service mock invocations')

export type DailyInvocationStatistic = typeof DailyInvocationStatisticSchema.infer

export const HeaderSchema = type({
  name: type('string').describe('Unique distinct name of this Header'),
  values: type('string[]').describe('Values for this Header'),
}).describe('Transport headers for both Requests and Responses')

export type Header = typeof HeaderSchema.infer

export const EventMessageSchema = type({
  'content?': type('string').describe('Body content for this message'),
  'headers?': type(HeaderSchema).array().describe('Headers for this message'),
  id: type('string').describe('Unique identifier of this message'),
  mediaType: type('string').describe('Content type of message'),
  'name?': type('string').describe('Unique distinct name of this message'),
  'operationId?': type('string').describe('Identifier of Operation this message is associated to'),
  'testCaseId?': type('string').describe(
    'Unique identifier of TestCase this message is attached (in case of a test)',
  ),
}).describe('')

export type EventMessage = typeof EventMessageSchema.infer

export const RequestSchema = type({
  'content?': type('string').describe('Body content for this request'),
  'headers?': type(HeaderSchema).array().describe('Headers for this Request'),
  'id?': type('string').describe('Unique identifier of Request'),
  name: type('string').describe('Unique distinct name of this Request'),
  operationId: type('string').describe('Identifier of Operation this Request is associated to'),
  'testCaseId?': type('string').describe(
    'Unique identifier of TestCase this Request is attached (in case of a test)',
  ),
}).describe('A mock invocation or test request')

export type Request = typeof RequestSchema.infer

export const ResponseSchema = type({
  'content?': type('string').describe('Body content of this Response'),
  'headers?': type(HeaderSchema).array().describe('Headers for this Response'),
  'id?': type('string').describe('Unique identifier of Response'),
  name: type('string').describe('Unique distinct name of this Response'),
  operationId: type('string').describe('Identifier of Operation this Response is associated to'),
  'testCaseId?': type('string').describe(
    'Unique identifier of TestCase this Response is attached (in case of a test)',
  ),
}).describe('A mock invocation or test response')

export type Response = typeof ResponseSchema.infer

export const RequestResponsePairSchema = type(
  type({
    request: RequestSchema.describe('The request part of the pair'),
    response: ResponseSchema.describe('The Response part of the pair'),
  }),
)
  .and(AbstractExchangeSchema)
  .describe('Request associated with corresponding Response')

export type RequestResponsePair = typeof RequestResponsePairSchema.infer

export const UnidirectionalEventSchema = type(
  type({
    eventMessage: EventMessageSchema.describe('Asynchronous message for this unidirectional event'),
  }),
)
  .and(AbstractExchangeSchema)
  .describe('Representation of an unidirectional exchange as an event message')

export type UnidirectionalEvent = typeof UnidirectionalEventSchema.infer

export const ExchangeSchema = type(type(RequestResponsePairSchema).and({ type: "'reqRespPair'" }))
  .or(type(UnidirectionalEventSchema).and({ type: "'unidirEvent'" }))
  .describe(
    'Abstract representation of a Service or API exchange type (request/response, event based, ...)',
  )

export type Exchange = typeof ExchangeSchema.infer

export const FeaturesConfigSchema = type({
  'async-api?': type({
    'default-binding?': 'string',
    'enabled?': 'string',
    'endpoint-AMQP?': 'string',
    'endpoint-GOOGLEPUBSUB?': 'string',
    'endpoint-KAFKA?': 'string',
    'endpoint-MQTT?': 'string',
    'endpoint-NATS?': 'string',
    'endpoint-WS?': 'string',
    'frequencies?': 'string',
  }).describe('Asynchronous feature properties'),
  'microcks-hub?': type({
    'allowed-roles?': 'string',
    'enabled?': 'string',
    'endpoint?': 'string',
  }).describe('Microcks Hub feature properties'),
  'repository-filter?': type({
    'enabled?': 'string',
    'label-key?': 'string',
    'label-label?': 'string',
    'label-list?': 'string',
  }).describe('Repository filtering feature properties'),
  'repository-tenancy?': type({
    'artifact-import-allowed-roles?': 'string',
    'enabled?': 'string',
  }).describe('Repository tenancy feature properties'),
  '+': 'delete',
}).describe('Representation of optional features configuration used by Microcks server')

export type FeaturesConfig = typeof FeaturesConfigSchema.infer

export const HeaderDTOSchema = type({
  name: type('string').describe('Unique distinct name of this Header'),
  values: type('string').describe('Values for this header (comma separated strings)'),
}).describe('Data Transfert Object for headers of both Requests and Responses')

export type HeaderDTO = typeof HeaderDTOSchema.infer

export const MetadataSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe('Annotations of attached object'),
  createdOn: type('number.integer').describe('Creation date of attached object'),
  'labels?': type({ '[string]': 'string' }).describe('Labels put on attached object'),
  lastUpdate: type('number.integer').describe('Last update of attached object'),
}).describe(
  'Commodity object for holding metadata on any entity. This object is inspired by Kubernetes metadata.',
)

export type Metadata = typeof MetadataSchema.infer

export const SecretRefSchema = type({
  name: type('string').describe('Distinct name of the referenced Secret'),
  secretId: type('string').describe('Unique identifier or referenced Secret'),
}).describe('Lightweight reference for an existing Secret')

export type SecretRef = typeof SecretRefSchema.infer

export const ServiceRefSchema = type({
  name: type('string').describe('The Service name'),
  serviceId: type('string').describe('Unique reference of a Service'),
  version: type('string').describe('The Service version'),
}).describe('Lightweight reference of an existing Service')

export type ServiceRef = typeof ServiceRefSchema.infer

export const ImportJobSchema = type({
  'active?': type('boolean').describe(
    'Whether this ImportJob is active (ie. scheduled for execution)',
  ),
  'createdDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date for this ImportJob'),
  'etag?': type('string').describe(
    'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
  ),
  'frequency?': type('string').describe('Reserved for future usage'),
  'id?': type('string').describe('Unique identifier of ImportJob'),
  'lastImportDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date last import was done'),
  'lastImportError?': type('string').describe('Error message of last import (if any)'),
  'mainArtifact?': type('boolean').describe(
    'Flag telling if considered as primary or secondary artifact. Default to `true`',
  ),
  'metadata?': MetadataSchema.describe('Metadata of ImportJob'),
  name: type('string').describe('Unique distinct name of this ImportJob'),
  'repositoryDisableSSLValidation?': type('boolean').describe(
    'Whether to disable SSL certificate verification when checking repository',
  ),
  repositoryUrl: type('string').describe('URL of mocks and tests repository artifact'),
  'secretRef?': SecretRefSchema.describe('Reference of a Secret to used when checking repository'),
  'serviceRefs?': type(ServiceRefSchema)
    .array()
    .describe('References of Services discovered when checking repository'),
}).describe(
  'An ImportJob allow defining a repository artifact to poll for discovering Services and APIs mocks and tests',
)

export type ImportJob = typeof ImportJobSchema.infer

export const KeycloakConfigSchema = type({
  'auth-server-url': type('string').describe('SSO Server authentication url'),
  enabled: type('boolean').describe('Whether Keycloak authentification and usage is enabled'),
  'public-client': type('string').describe(
    'Name of public-client that can be used for requesting OAuth token',
  ),
  realm: type('string').describe('Authentication realm name'),
  resource: type('string').describe('Name of Keycloak resource/application used on client side'),
  'ssl-required': type("'none' | 'external'").describe('SSL certificates requirements'),
}).describe('Representation of Keycloak / SSO configuration used by Microcks server')

export type KeycloakConfig = typeof KeycloakConfigSchema.infer

export const StringArraySchema = type('string[]').describe('A simple array of String')

export type StringArray = typeof StringArraySchema.infer

export const LabelsMapSchema = type({ '[string]': StringArraySchema }).describe(
  'A map which keys are already used labels keys and values are already used values for this key',
)

export type LabelsMap = typeof LabelsMapSchema.infer

export const MessageArraySchema = type(ExchangeSchema)
  .array()
  .describe('Array of Message for Service operations')

export type MessageArray = typeof MessageArraySchema.infer

export const ParameterConstraintSchema = type({
  'in?': type("'path' | 'query' | 'header'").describe('Parameter location'),
  'mustMatchRegexp?': type('string').describe(
    "Whether it's a regular expression matching constraint",
  ),
  name: type('string').describe('Parameter name'),
  'recopy?': type('boolean').describe("Whether it's a recopy constraint"),
  'required?': type('boolean').describe("Whether it's a required constraint"),
}).describe(
  'Companion object for Operation that may be used to express constraints on request parameters',
)

export type ParameterConstraint = typeof ParameterConstraintSchema.infer

export const OperationSchema = type({
  'bindings?': type({ '[string]': BindingSchema }).describe(
    'Map of protocol binding details for this operation',
  ),
  'defaultDelay?': type('number').describe('Default response time delay for mocks'),
  'dispatcher?': type('string').describe('Dispatcher strategy used for mocks'),
  'dispatcherRules?': type('string').describe('DispatcherRules used for mocks'),
  'inputName?': type('string').describe('Name of input parameters in case of Xml based Service'),
  method: type('string').describe('Represents transport method'),
  name: type('string').describe('Unique name of this Operation within Service scope'),
  'outputName?': type('string').describe('Name of output parameters in case of Xml based Service'),
  'parameterContraints?': type(ParameterConstraintSchema)
    .array()
    .describe('Contraints that may apply to mock invocatino on this operation'),
  'resourcePaths?': type('string[]').describe('Paths the mocks endpoints are mapped on'),
}).describe('An Operation of a Service or API')

export type Operation = typeof OperationSchema.infer

export const OperationHeadersSchema = type({ '[string]': type(HeaderDTOSchema).array() }).describe(
  'Specification of additional headers for a Service/API operations. Keys are operation name or "globals" (if header applies to all), values are Header objects DTO.',
)

export type OperationHeaders = typeof OperationHeadersSchema.infer

export const OperationOverrideDTOSchema = type({
  'defaultDelay?': type('number.integer').describe(
    'Default delay in milliseconds to apply to mock responses on this operation',
  ),
  'dispatcher?': type('string').describe('Type of dispatcher to apply for this operation'),
  'dispatcherRules?': type('string').describe('Rules of dispatcher for this operation'),
  'parameterConstraints?': type(ParameterConstraintSchema)
    .array()
    .describe('Constraints that may apply to incoming parameters on this operation'),
}).describe('Data Transfer object for grouping the mutable properties of an Operation')

export type OperationOverrideDTO = typeof OperationOverrideDTOSchema.infer

export const ResourceTypeSchema = type(
  "'WSDL' | 'XSD' | 'JSON_SCHEMA' | 'OPEN_API_SPEC' | 'OPEN_API_SCHEMA' | 'ASYNC_API_SPEC' | 'ASYNC_API_SCHEMA' | 'AVRO_SCHEMA' | 'PROTOBUF_SCHEMA' | 'PROTOBUF_DESCRIPTION' | 'GRAPHQL_SCHEMA'",
).describe('Types of managed resources for Services or APIs')

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResourceSchema = type({
  content: type('string').describe('String content of this resource'),
  id: type('string').describe('Uniquer identifier of this Service or API Resource'),
  name: type('string').describe('Unique name/business identifier for this Service or API resource'),
  'path?': type('string').describe('Relatvie path of this resource regarding main resource'),
  serviceId: type('string').describe(
    'Unique identifier of the Servoce or API this resource is attached to',
  ),
  'sourceArtifact?': type('string').describe(
    'Short name of the artifact this resource was extracted from',
  ),
  type: ResourceTypeSchema.describe('Type of this Service or API resource'),
}).describe('Resource represents a Service or API artifacts such as specification, contract')

export type Resource = typeof ResourceSchema.infer

export const SecretSchema = type({
  'caCertPem?': 'string',
  description: type('string').describe('Description of this Secret'),
  'id?': type('string').describe('Unique identifier of Secret'),
  name: type('string').describe('Unique distinct name of Secret'),
  'password?': 'string',
  'token?': 'string',
  'tokenHeader?': 'string',
  'username?': 'string',
}).describe(
  'A Secret allows grouping informations on how to access a restricted resource such as a repsoitory URL. Secrets are typically used by ImpoortJobs.',
)

export type Secret = typeof SecretSchema.infer

export const ServiceSchema = type({
  'id?': type('string').describe('Unique identifier for this Service or API'),
  'metadata?': MetadataSchema.describe('Metadata of Service'),
  name: type('string').describe(
    'Distinct name for this Service or API (maybe shared among many versions)',
  ),
  'operations?': type(OperationSchema).array().describe('Set of Operations for Service or API'),
  type: type(
    "'REST' | 'SOAP_HTTP' | 'GENERIC_REST' | 'GENERIC_EVENT' | 'EVENT' | 'GRPC' | 'GRAPHQL'",
  ).describe('Service or API Type'),
  version: type('string').describe('Distinct version for a named Service or API'),
  'xmlNS?': type('string').describe('Associated Xml Namespace in case of Xml based Service'),
}).describe('Represents a Service or API definition as registred into Microcks repository')

export type Service = typeof ServiceSchema.infer

export const ServiceViewSchema = type({
  messagesMap: type({ '[string]': MessageArraySchema }).describe(
    'Map of messages for this Service. Keys are operation name, values are array of messages for this operation',
  ),
  service: ServiceSchema.describe('Wrapped service description'),
}).describe('Aggregate bean for grouping a Service an its messages pairs')

export type ServiceView = typeof ServiceViewSchema.infer

export const SnapshotUploadSchema = type({
  file: type('File').describe('The repository snapshot file'),
}).describe('Upload of a repository snapshot file')

export type SnapshotUpload = typeof SnapshotUploadSchema.infer

export const TestStepResultSchema = type({
  'elapsedTime?': type('number').describe(
    'Elapsed time in milliseconds since the test step beginning',
  ),
  'eventMessageName?': type('string').describe('Name of event this test step is bound to'),
  'message?': type('string').describe('Error message that may be associated to this test step'),
  'requestName?': type('string').describe('Name of request this test step is bound to'),
  success: type('boolean').describe('Flag telling if test case is a success'),
  elapsedTome: 'unknown',
}).describe(
  'TestStepResult is an entity embedded within TestCaseResult. They are created for each request associated with an operation / action of a microservice.',
)

export type TestStepResult = typeof TestStepResultSchema.infer

export const TestCaseResultSchema = type({
  elapsedTime: type('number').describe(
    'Elapsed time in milliseconds since the test case beginning',
  ),
  operationName: type('string').describe('Name of operation this test case is bound to'),
  success: type('boolean').describe('Flag telling if test case is a success'),
  'testStepResults?': type(TestStepResultSchema)
    .array()
    .describe('Test steps associated to this test case'),
}).describe(
  'Companion objects for TestResult. Each TestCaseResult correspond to a particuliar service operation / action reference by the operationName field. TestCaseResults owns a collection of TestStepResults (one for every request associated to service operation / action).',
)

export type TestCaseResult = typeof TestCaseResultSchema.infer

export const TestCaseReturnDTOSchema = type({
  operationName: type('string').describe('Name of related operation for this TestCase'),
})

export type TestCaseReturnDTO = typeof TestCaseReturnDTOSchema.infer

export const TrendSchema = type("'DOWN' | 'LOW_DOWN' | 'STABLE' | 'LOW_UP' | 'UP'").describe(
  'Evolution trend qualifier',
)

export type Trend = typeof TrendSchema.infer

export const TestConformanceMetricSchema = type({
  'aggregationLabelValue?': type('string').describe(
    'Value of the label used for metrics aggregation (if any)',
  ),
  currentScore: type('number').describe('Current test conformance score for the related Service'),
  id: type('string').describe('Unique identifier of coverage metric'),
  'lastUpdateDay?': type('string').describe('The day of latest score update (in yyyyMMdd format)'),
  'latestScores?': type({ '[string]': 'number' }).describe(
    'History of latest scores (key is date with format yyyyMMdd, value is score as double)',
  ),
  'latestTrend?': TrendSchema.describe('Evolution trend of currentScore'),
  maxPossibleScore: type('number').describe(
    'Maximum conformance score that can be reached (depends on samples expresiveness)',
  ),
  serviceId: type('string').describe('Unique identifier of the Service this metric is related to'),
}).describe(
  'Represents the test conformance metrics (current score, history and evolution trend) of a Service',
)

export type TestConformanceMetric = typeof TestConformanceMetricSchema.infer

export const TestRunnerTypeSchema = type(
  "'HTTP' | 'SOAP_HTTP' | 'SOAP_UI' | 'POSTMAN' | 'OPEN_API_SCHEMA' | 'ASYNC_API_SCHEMA' | 'GRPC_PROTOBUF' | 'GRAPHQL_SCHEMA'",
).describe('Type of test strategy (different strategies are implemented by different runners)')

export type TestRunnerType = typeof TestRunnerTypeSchema.infer

export const TestRequestSchema = type({
  'filteredOperations?': type('string[]').describe('A restriction on service operations to test'),
  'operationHeaders?': OperationHeadersSchema.describe('This test operations headers override'),
  runnerType: TestRunnerTypeSchema.describe('Runner used for this test'),
  'secretName?': type('string').describe(
    'The name of Secret to use for connecting the test endpoint',
  ),
  serviceId: type('string').describe('Unique identifier of service to test'),
  testEndpoint: type('string').describe('Endpoint to test for this service'),
  timeout: type('number.integer').describe(
    'The maximum time (in milliseconds) to wait for this test ends',
  ),
}).describe('Test request is a minimalist wrapper for requesting the launch of a new test')

export type TestRequest = typeof TestRequestSchema.infer

export const TestResultSchema = type({
  'elapsedTime?': type('number').describe('Elapsed time in milliseconds since test beginning'),
  id: type('string').describe('Unique identifier of TestResult'),
  inProgress: type('boolean').describe('Flag telling is test is still in progress'),
  'operationHeaders?': OperationHeadersSchema.describe('This test operations headers override'),
  runnerType: TestRunnerTypeSchema.describe('Runner used for this test'),
  'secretRef?': SecretRefSchema.describe(
    'The referrence of the Secret used for connecting to test endpoint',
  ),
  serviceId: type('string').describe('Unique identifier of service tested'),
  success: type('boolean').describe('Flag telling if test is a success'),
  'testCaseResults?': type(TestCaseResultSchema)
    .array()
    .describe('TestCase results associated to this test'),
  testDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of creation date of this service'),
  testNumber: type('number').describe(
    'Incremental number for tracking number of tests of a service',
  ),
  testedEndpoint: type('string').describe('Endpoint used during test'),
  'timeout?': type('number.integer').describe(
    'The maximum time (in milliseconds) to wait for this test ends',
  ),
  version: type('number').describe('Revision number of this test'),
}).describe(
  'Represents the result of a Service or API test run by Microcks. Tests are related to a service and made of multiple test cases corresponding to each operations / actions composing service. Tests are run against a specific endpoint named testedEndpoint. It holds global markers telling if test still ran, is a success, how many times is has taken and so on ...',
)

export type TestResult = typeof TestResultSchema.infer

export const TestResultSummarySchema = type({
  id: type('string').describe('Unique identifier of TestResult'),
  serviceId: type('string').describe('Unique identifier of service tested'),
  success: type('boolean').describe('Flag telling if test is a success'),
  testDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of creation date of this service'),
}).describe('Represents the summary result of a Service or API test run by Microcks. ')

export type TestResultSummary = typeof TestResultSummarySchema.infer

export const TestReturnSchema = type({
  code: type('number.integer').describe('Return code for test (0 means Success, 1 means Failure)'),
  elapsedTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Elapsed time in milliseconds'),
  'eventMessage?': EventMessageSchema.describe('Event Message received for this test'),
  'message?': type('string').describe('Error message if any'),
  'request?': RequestSchema.describe('Request sent for this test'),
  'response?': ResponseSchema.describe('Response returned for this test'),
}).describe('TestReturn is used for wrapping the return code of a test step execution')

export type TestReturn = typeof TestReturnSchema.infer

export const WeightedMetricValueSchema = type({
  name: type('string').describe('Metric name or serie name'),
  value: type('number.integer').describe('The value of this metric'),
  weight: type('number.integer').describe('Weight of this metric value (typically a percentage)'),
}).describe('Value of a metric with an associated weight')

export type WeightedMetricValue = typeof WeightedMetricValueSchema.infer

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
  content: { 'application/json': { schema: type(ServiceSchema).or(ServiceViewSchema) } },
  description: '',
}

export const postArtifactUploadHandler = defineHandler({
  query: {
    '~standard': type({
      mainArtifact: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: { '~standard': ArtifactUploadSchema['~standard'] },
})

export const getExportHandler = defineHandler({
  query: {
    '~standard': type({
      serviceIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const getFeaturesConfigHandler = defineHandler({})

export const postImportHandler = defineHandler({
  form: { '~standard': SnapshotUploadSchema['~standard'] },
})

export const getJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ImportJobSchema).array()['~standard'] },
})

export const postJobsHandler = defineHandler({
  json: { '~standard': ImportJobSchema['~standard'] },
  response: { '~standard': ImportJobSchema['~standard'] },
})

export const getJobsCountHandler = defineHandler({
  response: { '~standard': CounterSchema['~standard'] },
})

export const getJobsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ImportJobSchema['~standard'] },
})

export const postJobsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ImportJobSchema['~standard'] },
  response: { '~standard': ImportJobSchema['~standard'] },
})

export const deleteJobsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putJobsIdActivateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ImportJobSchema['~standard'] },
})

export const putJobsIdStartHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ImportJobSchema['~standard'] },
})

export const putJobsIdStopHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ImportJobSchema['~standard'] },
})

export const getKeycloakConfigHandler = defineHandler({
  response: { '~standard': KeycloakConfigSchema['~standard'] },
})

export const getMetricsConformanceAggregateHandler = defineHandler({
  response: { '~standard': type(WeightedMetricValueSchema).array()['~standard'] },
})

export const getMetricsConformanceServiceServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': TestConformanceMetricSchema['~standard'] },
})

export const getMetricsInvocationsGlobalHandler = defineHandler({
  query: { '~standard': type({ 'day?': 'string' })['~standard'] },
  response: { '~standard': DailyInvocationStatisticSchema['~standard'] },
})

export const getMetricsInvocationsGlobalLatestHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CounterMapSchema['~standard'] },
})

export const getMetricsInvocationsTopHandler = defineHandler({
  query: {
    '~standard': type({
      'day?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(DailyInvocationStatisticSchema).array()['~standard'] },
})

export const getMetricsInvocationsServiceNameServiceVersionHandler = defineHandler({
  param: { '~standard': type({ serviceName: 'string', serviceVersion: 'string' })['~standard'] },
  query: { '~standard': type({ 'day?': 'string' })['~standard'] },
  response: { '~standard': DailyInvocationStatisticSchema['~standard'] },
})

export const getMetricsTestsLatestHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(TestResultSummarySchema).array()['~standard'] },
})

export const getResourcesServiceServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': type(ResourceSchema).array()['~standard'] },
})

export const getResourcesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ResourceSchema['~standard'] },
})

export const getSecretsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(SecretSchema).array()['~standard'] },
})

export const postSecretsHandler = defineHandler({
  json: { '~standard': SecretSchema['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const getSecretsCountHandler = defineHandler({
  response: { '~standard': CounterSchema['~standard'] },
})

export const getSecretsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const putSecretsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const deleteSecretsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getServicesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const getServicesCountHandler = defineHandler({
  response: { '~standard': CounterSchema['~standard'] },
})

export const getServicesLabelsHandler = defineHandler({
  response: { '~standard': LabelsMapSchema['~standard'] },
})

export const getServicesSearchHandler = defineHandler({
  query: { '~standard': type({ queryMap: type({ '[string]': 'string' }) })['~standard'] },
  response: { '~standard': type(ServiceSchema).array()['~standard'] },
})

export const getServicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'messages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ServiceSchema).or(ServiceViewSchema)['~standard'] },
})

export const deleteServicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putServicesIdMetadataHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': MetadataSchema['~standard'] },
})

export const putServicesIdOperationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ operationName: 'string' })['~standard'] },
  json: { '~standard': OperationOverrideDTOSchema['~standard'] },
})

export const postTestsHandler = defineHandler({
  json: { '~standard': TestRequestSchema['~standard'] },
  response: { '~standard': TestResultSchema['~standard'] },
})

export const getTestsServiceServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': type(TestResultSchema).array()['~standard'] },
})

export const getTestsServiceServiceIdCountHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': CounterSchema['~standard'] },
})

export const getTestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TestResultSchema['~standard'] },
})

export const getTestsIdEventsTestCaseIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', testCaseId: 'string' })['~standard'] },
  response: { '~standard': type(UnidirectionalEventSchema).array()['~standard'] },
})

export const getTestsIdMessagesTestCaseIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', testCaseId: 'string' })['~standard'] },
  response: { '~standard': type(RequestResponsePairSchema).array()['~standard'] },
})

export const postTestsIdTestCaseResultHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': TestCaseReturnDTOSchema['~standard'] },
  response: { '~standard': TestCaseResultSchema['~standard'] },
})

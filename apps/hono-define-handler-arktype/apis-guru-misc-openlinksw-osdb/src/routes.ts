import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EntryPointParameterSchema = type({
  description: type('string').describe(
    'A short description of the parameter for use in the OSDB Action Console. Optional - may be null.',
  ),
  display_name: type('string').describe(
    "The parameter's display name in the OSDB Action Console. Optional - may be null.",
  ),
  parameter_name: type('string').describe(
    'The parameter name as present in the HTTP request. e.g. the key name in a query string key-value pair.',
  ),
  permitted_values: type('string[]').describe(
    'If the parameter accepts only a limited set of values, the allowed set of values. Null if not applicable.',
  ),
  required: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1',
  ).describe('A flag indicating if the parameter is optional.'),
  type: type("'query' | 'header' | 'uri' | 'path' | 'body'").describe(
    'The type of the parameter, indicating its location in the HTTP request.',
  ),
})

export type EntryPointParameter = typeof EntryPointParameterSchema.infer

export const EntryPointSchema = type({
  content_types: type('string[]').describe(
    'The supported MIME type(s) for an EntryPoint response.',
  ),
  description: type('string').describe(
    'A short description of the action. Optional - may be null.',
  ),
  encoding_types: type('string[]').describe(
    'The supported MIME type(s) for an EntryPoint request. Null if not applicable.',
  ),
  http_method: type("'GET' | 'PUT' | 'POST' | 'DELETE'").describe(
    'The HTTP method used by the EntryPoint.',
  ),
  name: type('string').describe(
    "A word or short phrase to be used as the action's display name. Optional - may be null.",
  ),
  parameters: type(EntryPointParameterSchema)
    .array()
    .describe('Descriptions of the EntryPoint parameters. Null if not applicable.'),
  url: type('string.url').describe(
    'The EntryPoint URL. It will be non-null if url_template is null.',
  ),
  url_template: type('string').describe(
    "The EntryPoint's URL template. Only required if the entry point URL is parameterized. Property 'url' will be null if url_template is non-null.",
  ),
})

export type EntryPoint = typeof EntryPointSchema.infer

export const ActionDescriptionSchema = type({
  action_id: type('string').describe('A unique one word identifier for the action.'),
  'description?': type('string').describe('A short description of the action.'),
  entry_point: EntryPointSchema,
})

export type ActionDescription = typeof ActionDescriptionSchema.infer

export const ActionHelpSchema = type({
  action_id: type('string').describe('A unique one word identifier for the action.'),
  help_text: type('string').describe('The help text for the action.'),
  service_id: type('string').describe('A unique one word identifier for the service.'),
})

export type ActionHelp = typeof ActionHelpSchema.infer

export const ActionHelpResponseSchema = type({
  api: type('string').describe('The path of the REST API method'),
  method: type('string').describe('The name of the REST API method'),
  response: ActionHelpSchema,
  status: "'success'",
})

export type ActionHelpResponse = typeof ActionHelpResponseSchema.infer

export const DescribeActionResponseSchema = type({
  api: type('string').describe('The path of the REST API method'),
  method: type('string').describe('The name of the REST API method'),
  response: ActionDescriptionSchema,
  status: "'success'",
})

export type DescribeActionResponse = typeof DescribeActionResponseSchema.infer

export const ServiceDescriptionSchema = type({
  'description?': type('string').describe('A short description of the service.'),
  import_source_uri: type('string.url').describe(
    'The URI of the source service description document used to load the service into OSDB.',
  ),
  service_id: type('string').describe('A unique one word identifier for the service.'),
  service_name: type('string').describe('A word or phrase naming the service.'),
})

export type ServiceDescription = typeof ServiceDescriptionSchema.infer

export const DescribeServiceResponseSchema = type({
  api: type('string').describe('The path of the REST API method'),
  method: type('string').describe('The name of the REST API method'),
  response: ServiceDescriptionSchema,
  status: "'success'",
})

export type DescribeServiceResponse = typeof DescribeServiceResponseSchema.infer

export const ErrorModelSchema = type({
  'api?': type('string').describe('The path of the REST API method reporting the error'),
  'method?': type('string').describe('The name of the REST API method reporting the error'),
  'response?': type('string').describe('A message describing the error'),
  'status?': "'error'",
})

export type ErrorModel = typeof ErrorModelSchema.infer

export const ExecBodySchema = type({
  'action_specific_property1?': type('string').describe(
    'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
  ),
  'action_specific_property2?': type('string').describe(
    'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
  ),
  'osdb:body_data_encoding?': type('string').describe(
    'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
  ),
  'osdb:body_data_raw?': type('string').describe(
    'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
  ),
  'osdb:body_data_src_url?': type('string.url').describe(
    'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
  ),
  'osdb:output_type?': type("'url_only' | 'generate_rdf' | 'display_rdf'").describe(
    'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
  ),
  'osdb:response_format?': type('string').describe(
    "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
  ),
})

export type ExecBody = typeof ExecBodySchema.infer

export const ListActionsResponseSchema = type({
  api: type('string').describe('The path of the REST API method'),
  method: type('string').describe('The name of the REST API method'),
  response: type(ActionDescriptionSchema).array(),
  status: "'success'",
})

export type ListActionsResponse = typeof ListActionsResponseSchema.infer

export const ListServicesResponseSchema = type({
  api: type('string').describe('The path of the REST API method'),
  method: type('string').describe('The name of the REST API method'),
  response: type(ServiceDescriptionSchema).array(),
  status: "'success'",
})

export type ListServicesResponse = typeof ListServicesResponseSchema.infer

export const LoginResponseSchema = type({
  api: type('string').describe('The path of the REST API method'),
  method: type('string').describe('The name of the REST API method'),
  response: type({ user: type('string').describe('The WebID of the user who has logged in.') }),
  status: "'success'",
})

export type LoginResponse = typeof LoginResponseSchema.infer

export const LogoutResponseSchema = type({
  api: type('string').describe('The path of the REST API method'),
  method: type('string').describe('The name of the REST API method'),
  response: type({ user: type('string').describe('The WebID of the user who has logged out.') }),
  status: "'success'",
})

export type LogoutResponse = typeof LogoutResponseSchema.infer

export const getApiV1ActionsServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': ListActionsResponseSchema['~standard'] },
})

export const getApiV1ActionsServiceIdActionIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', actionId: 'string' })['~standard'] },
  response: { '~standard': DescribeActionResponseSchema['~standard'] },
})

export const postApiV1ActionsServiceIdActionIdExecHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', actionId: 'string' })['~standard'] },
  json: { '~standard': ExecBodySchema['~standard'] },
})

export const getApiV1ActionsServiceIdActionIdHelpHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', actionId: 'string' })['~standard'] },
  response: { '~standard': ActionHelpResponseSchema['~standard'] },
})

export const getApiV1LoginHandler = defineHandler({
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const getApiV1LogoutHandler = defineHandler({
  response: { '~standard': LogoutResponseSchema['~standard'] },
})

export const getApiV1ServicesHandler = defineHandler({
  response: { '~standard': ListServicesResponseSchema['~standard'] },
})

export const postApiV1ServicesHandler = defineHandler({
  json: {
    '~standard': type({
      service_description_url: type('string').describe(
        'The URL of the resource containing the service description to load.',
      ),
      'service_moniker?': type('string').describe(
        'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      api: type('string').describe('The path of the REST API method'),
      method: type('string').describe('The name of the REST API method'),
      response: type('string').describe('Confirmation message'),
      status: "'success'",
    })['~standard'],
  },
})

export const getApiV1ServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': DescribeServiceResponseSchema['~standard'] },
})

export const deleteApiV1ServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      api: type('string').describe('The path of the REST API method'),
      method: type('string').describe('The name of the REST API method'),
      response: type('string').describe('Confirmation message'),
      status: "'success'",
    })['~standard'],
  },
})

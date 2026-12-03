import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EntryPointParameterSchema = v.object({
  description: v.pipe(
    v.string(),
    v.description(
      'A short description of the parameter for use in the OSDB Action Console. Optional - may be null.',
    ),
  ),
  display_name: v.pipe(
    v.string(),
    v.description(
      "The parameter's display name in the OSDB Action Console. Optional - may be null.",
    ),
  ),
  parameter_name: v.pipe(
    v.string(),
    v.description(
      'The parameter name as present in the HTTP request. e.g. the key name in a query string key-value pair.',
    ),
  ),
  permitted_values: v.pipe(
    v.array(v.string()),
    v.description(
      'If the parameter accepts only a limited set of values, the allowed set of values. Null if not applicable.',
    ),
  ),
  required: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(1),
    ),
    v.description('A flag indicating if the parameter is optional.'),
  ),
  type: v.pipe(
    v.picklist(['query', 'header', 'uri', 'path', 'body']),
    v.description('The type of the parameter, indicating its location in the HTTP request.'),
  ),
})

export type EntryPointParameter = v.InferOutput<typeof EntryPointParameterSchema>

export const EntryPointSchema = v.object({
  content_types: v.pipe(
    v.array(v.string()),
    v.description('The supported MIME type(s) for an EntryPoint response.'),
  ),
  description: v.pipe(
    v.string(),
    v.description('A short description of the action. Optional - may be null.'),
  ),
  encoding_types: v.pipe(
    v.array(v.string()),
    v.description('The supported MIME type(s) for an EntryPoint request. Null if not applicable.'),
  ),
  http_method: v.pipe(
    v.picklist(['GET', 'PUT', 'POST', 'DELETE']),
    v.description('The HTTP method used by the EntryPoint.'),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      "A word or short phrase to be used as the action's display name. Optional - may be null.",
    ),
  ),
  parameters: v.pipe(
    v.array(EntryPointParameterSchema),
    v.description('Descriptions of the EntryPoint parameters. Null if not applicable.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The EntryPoint URL. It will be non-null if url_template is null.'),
  ),
  url_template: v.pipe(
    v.string(),
    v.description(
      "The EntryPoint's URL template. Only required if the entry point URL is parameterized. Property 'url' will be null if url_template is non-null.",
    ),
  ),
})

export type EntryPoint = v.InferOutput<typeof EntryPointSchema>

export const ActionDescriptionSchema = v.object({
  action_id: v.pipe(v.string(), v.description('A unique one word identifier for the action.')),
  description: v.optional(v.pipe(v.string(), v.description('A short description of the action.'))),
  entry_point: EntryPointSchema,
})

export type ActionDescription = v.InferOutput<typeof ActionDescriptionSchema>

export const ActionHelpSchema = v.object({
  action_id: v.pipe(v.string(), v.description('A unique one word identifier for the action.')),
  help_text: v.pipe(v.string(), v.description('The help text for the action.')),
  service_id: v.pipe(v.string(), v.description('A unique one word identifier for the service.')),
})

export type ActionHelp = v.InferOutput<typeof ActionHelpSchema>

export const ActionHelpResponseSchema = v.object({
  api: v.pipe(v.string(), v.description('The path of the REST API method')),
  method: v.pipe(v.string(), v.description('The name of the REST API method')),
  response: ActionHelpSchema,
  status: v.optional(v.literal('success'), 'success'),
})

export type ActionHelpResponse = v.InferOutput<typeof ActionHelpResponseSchema>

export const DescribeActionResponseSchema = v.object({
  api: v.pipe(v.string(), v.description('The path of the REST API method')),
  method: v.pipe(v.string(), v.description('The name of the REST API method')),
  response: ActionDescriptionSchema,
  status: v.optional(v.literal('success'), 'success'),
})

export type DescribeActionResponse = v.InferOutput<typeof DescribeActionResponseSchema>

export const ServiceDescriptionSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.description('A short description of the service.'))),
  import_source_uri: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description(
      'The URI of the source service description document used to load the service into OSDB.',
    ),
  ),
  service_id: v.pipe(v.string(), v.description('A unique one word identifier for the service.')),
  service_name: v.pipe(v.string(), v.description('A word or phrase naming the service.')),
})

export type ServiceDescription = v.InferOutput<typeof ServiceDescriptionSchema>

export const DescribeServiceResponseSchema = v.object({
  api: v.pipe(v.string(), v.description('The path of the REST API method')),
  method: v.pipe(v.string(), v.description('The name of the REST API method')),
  response: ServiceDescriptionSchema,
  status: v.optional(v.literal('success'), 'success'),
})

export type DescribeServiceResponse = v.InferOutput<typeof DescribeServiceResponseSchema>

export const ErrorModelSchema = v.object({
  api: v.optional(
    v.pipe(v.string(), v.description('The path of the REST API method reporting the error')),
  ),
  method: v.optional(
    v.pipe(v.string(), v.description('The name of the REST API method reporting the error')),
  ),
  response: v.optional(v.pipe(v.string(), v.description('A message describing the error'))),
  status: v.optional(v.literal('error'), 'error'),
})

export type ErrorModel = v.InferOutput<typeof ErrorModelSchema>

export const ExecBodySchema = v.partial(
  v.object({
    action_specific_property1: v.pipe(
      v.string(),
      v.description(
        'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
      ),
    ),
    action_specific_property2: v.pipe(
      v.string(),
      v.description(
        'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
      ),
    ),
    'osdb:body_data_encoding': v.pipe(
      v.string(),
      v.description(
        'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
      ),
    ),
    'osdb:body_data_raw': v.pipe(
      v.string(),
      v.description(
        'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
      ),
    ),
    'osdb:body_data_src_url': v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
      ),
    ),
    'osdb:output_type': v.pipe(
      v.picklist(['url_only', 'generate_rdf', 'display_rdf']),
      v.description(
        'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
      ),
    ),
    'osdb:response_format': v.pipe(
      v.string(),
      v.description(
        "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
      ),
    ),
  }),
)

export type ExecBody = v.InferOutput<typeof ExecBodySchema>

export const ListActionsResponseSchema = v.object({
  api: v.pipe(v.string(), v.description('The path of the REST API method')),
  method: v.pipe(v.string(), v.description('The name of the REST API method')),
  response: v.array(ActionDescriptionSchema),
  status: v.optional(v.literal('success'), 'success'),
})

export type ListActionsResponse = v.InferOutput<typeof ListActionsResponseSchema>

export const ListServicesResponseSchema = v.object({
  api: v.pipe(v.string(), v.description('The path of the REST API method')),
  method: v.pipe(v.string(), v.description('The name of the REST API method')),
  response: v.array(ServiceDescriptionSchema),
  status: v.optional(v.literal('success'), 'success'),
})

export type ListServicesResponse = v.InferOutput<typeof ListServicesResponseSchema>

export const LoginResponseSchema = v.object({
  api: v.pipe(v.string(), v.description('The path of the REST API method')),
  method: v.pipe(v.string(), v.description('The name of the REST API method')),
  response: v.object({
    user: v.pipe(v.string(), v.description('The WebID of the user who has logged in.')),
  }),
  status: v.optional(v.literal('success'), 'success'),
})

export type LoginResponse = v.InferOutput<typeof LoginResponseSchema>

export const LogoutResponseSchema = v.object({
  api: v.pipe(v.string(), v.description('The path of the REST API method')),
  method: v.pipe(v.string(), v.description('The name of the REST API method')),
  response: v.object({
    user: v.pipe(v.string(), v.description('The WebID of the user who has logged out.')),
  }),
  status: v.optional(v.literal('success'), 'success'),
})

export type LogoutResponse = v.InferOutput<typeof LogoutResponseSchema>

export const getApiV1ActionsServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: ListActionsResponseSchema,
})

export const getApiV1ActionsServiceIdActionIdHandler = defineHandler({
  param: v.object({ serviceId: v.string(), actionId: v.string() }),
  response: DescribeActionResponseSchema,
})

export const postApiV1ActionsServiceIdActionIdExecHandler = defineHandler({
  param: v.object({ serviceId: v.string(), actionId: v.string() }),
  json: ExecBodySchema,
})

export const getApiV1ActionsServiceIdActionIdHelpHandler = defineHandler({
  param: v.object({ serviceId: v.string(), actionId: v.string() }),
  response: ActionHelpResponseSchema,
})

export const getApiV1LoginHandler = defineHandler({ response: LoginResponseSchema })

export const getApiV1LogoutHandler = defineHandler({ response: LogoutResponseSchema })

export const getApiV1ServicesHandler = defineHandler({ response: ListServicesResponseSchema })

export const postApiV1ServicesHandler = defineHandler({
  json: v.object({
    service_description_url: v.pipe(
      v.string(),
      v.description('The URL of the resource containing the service description to load.'),
    ),
    service_moniker: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
        ),
      ),
    ),
  }),
  response: v.object({
    api: v.pipe(v.string(), v.description('The path of the REST API method')),
    method: v.pipe(v.string(), v.description('The name of the REST API method')),
    response: v.pipe(v.string(), v.description('Confirmation message')),
    status: v.optional(v.literal('success'), 'success'),
  }),
})

export const getApiV1ServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: DescribeServiceResponseSchema,
})

export const deleteApiV1ServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: v.object({
    api: v.pipe(v.string(), v.description('The path of the REST API method')),
    method: v.pipe(v.string(), v.description('The name of the REST API method')),
    response: v.pipe(v.string(), v.description('Confirmation message')),
    status: v.optional(v.literal('success'), 'success'),
  }),
})

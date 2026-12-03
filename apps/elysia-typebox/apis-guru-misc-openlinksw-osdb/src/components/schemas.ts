import { t } from 'elysia'

export const EntryPointParameterSchema = t.Object({
  description: t.String({
    description:
      'A short description of the parameter for use in the OSDB Action Console. Optional - may be null.',
  }),
  display_name: t.String({
    description: "The parameter's display name in the OSDB Action Console. Optional - may be null.",
  }),
  parameter_name: t.String({
    description:
      'The parameter name as present in the HTTP request. e.g. the key name in a query string key-value pair.',
  }),
  permitted_values: t.Array(t.String(), {
    description:
      'If the parameter accepts only a limited set of values, the allowed set of values. Null if not applicable.',
  }),
  required: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 1,
    description: 'A flag indicating if the parameter is optional.',
  }),
  type: t.UnionEnum(['query', 'header', 'uri', 'path', 'body'], {
    description: 'The type of the parameter, indicating its location in the HTTP request.',
    default: undefined,
  }),
})

export const EntryPointSchema = t.Object({
  content_types: t.Array(t.String(), {
    description: 'The supported MIME type(s) for an EntryPoint response.',
  }),
  description: t.String({
    description: 'A short description of the action. Optional - may be null.',
  }),
  encoding_types: t.Array(t.String(), {
    description: 'The supported MIME type(s) for an EntryPoint request. Null if not applicable.',
  }),
  http_method: t.UnionEnum(['GET', 'PUT', 'POST', 'DELETE'], {
    description: 'The HTTP method used by the EntryPoint.',
    default: undefined,
  }),
  name: t.String({
    description:
      "A word or short phrase to be used as the action's display name. Optional - may be null.",
  }),
  parameters: t.Array(EntryPointParameterSchema, {
    description: 'Descriptions of the EntryPoint parameters. Null if not applicable.',
  }),
  url: t.String({
    format: 'uri',
    description: 'The EntryPoint URL. It will be non-null if url_template is null.',
  }),
  url_template: t.String({
    format: 'uri-template',
    description:
      "The EntryPoint's URL template. Only required if the entry point URL is parameterized. Property 'url' will be null if url_template is non-null.",
  }),
})

export const ActionDescriptionSchema = t.Object({
  action_id: t.String({ description: 'A unique one word identifier for the action.' }),
  description: t.Optional(t.String({ description: 'A short description of the action.' })),
  entry_point: EntryPointSchema,
})

export const ActionHelpSchema = t.Object({
  action_id: t.String({ description: 'A unique one word identifier for the action.' }),
  help_text: t.String({ description: 'The help text for the action.' }),
  service_id: t.String({ description: 'A unique one word identifier for the service.' }),
})

export const ActionHelpResponseSchema = t.Object({
  api: t.String({ description: 'The path of the REST API method' }),
  method: t.String({ description: 'The name of the REST API method' }),
  response: ActionHelpSchema,
  status: t.Literal('success', { default: 'success' }),
})

export const DescribeActionResponseSchema = t.Object({
  api: t.String({ description: 'The path of the REST API method' }),
  method: t.String({ description: 'The name of the REST API method' }),
  response: ActionDescriptionSchema,
  status: t.Literal('success', { default: 'success' }),
})

export const ServiceDescriptionSchema = t.Object({
  description: t.Optional(t.String({ description: 'A short description of the service.' })),
  import_source_uri: t.String({
    format: 'uri',
    description:
      'The URI of the source service description document used to load the service into OSDB.',
  }),
  service_id: t.String({ description: 'A unique one word identifier for the service.' }),
  service_name: t.String({ description: 'A word or phrase naming the service.' }),
})

export const DescribeServiceResponseSchema = t.Object({
  api: t.String({ description: 'The path of the REST API method' }),
  method: t.String({ description: 'The name of the REST API method' }),
  response: ServiceDescriptionSchema,
  status: t.Literal('success', { default: 'success' }),
})

export const ErrorModelSchema = t.Object({
  api: t.Optional(t.String({ description: 'The path of the REST API method reporting the error' })),
  method: t.Optional(
    t.String({ description: 'The name of the REST API method reporting the error' }),
  ),
  response: t.Optional(t.String({ description: 'A message describing the error' })),
  status: t.Optional(t.Literal('error', { default: 'error' })),
})

export const ExecBodySchema = t.Object({
  action_specific_property1: t.Optional(
    t.String({
      description:
        'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
    }),
  ),
  action_specific_property2: t.Optional(
    t.String({
      description:
        'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
    }),
  ),
  'osdb:body_data_encoding': t.Optional(
    t.String({
      description:
        'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
    }),
  ),
  'osdb:body_data_raw': t.Optional(
    t.String({
      format: 'byte',
      description:
        'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
    }),
  ),
  'osdb:body_data_src_url': t.Optional(
    t.String({
      format: 'uri',
      description:
        'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
    }),
  ),
  'osdb:output_type': t.Optional(
    t.UnionEnum(['url_only', 'generate_rdf', 'display_rdf'], {
      description:
        'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
      default: undefined,
    }),
  ),
  'osdb:response_format': t.Optional(
    t.String({
      description:
        "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
    }),
  ),
})

export const ListActionsResponseSchema = t.Object({
  api: t.String({ description: 'The path of the REST API method' }),
  method: t.String({ description: 'The name of the REST API method' }),
  response: t.Array(ActionDescriptionSchema),
  status: t.Literal('success', { default: 'success' }),
})

export const ListServicesResponseSchema = t.Object({
  api: t.String({ description: 'The path of the REST API method' }),
  method: t.String({ description: 'The name of the REST API method' }),
  response: t.Array(ServiceDescriptionSchema),
  status: t.Literal('success', { default: 'success' }),
})

export const LoginResponseSchema = t.Object({
  api: t.String({ description: 'The path of the REST API method' }),
  method: t.String({ description: 'The name of the REST API method' }),
  response: t.Object({
    user: t.String({ description: 'The WebID of the user who has logged in.' }),
  }),
  status: t.Literal('success', { default: 'success' }),
})

export const LogoutResponseSchema = t.Object({
  api: t.String({ description: 'The path of the REST API method' }),
  method: t.String({ description: 'The name of the REST API method' }),
  response: t.Object({
    user: t.String({ description: 'The WebID of the user who has logged out.' }),
  }),
  status: t.Literal('success', { default: 'success' }),
})

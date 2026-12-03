import { Type, type Static } from 'typebox'

export const EntryPointParameterSchema = Type.Object(
  {
    description: Type.String({
      description:
        'A short description of the parameter for use in the OSDB Action Console. Optional - may be null.',
    }),
    display_name: Type.String({
      description:
        "The parameter's display name in the OSDB Action Console. Optional - may be null.",
    }),
    parameter_name: Type.String({
      description:
        'The parameter name as present in the HTTP request. e.g. the key name in a query string key-value pair.',
    }),
    permitted_values: Type.Array(Type.String(), {
      description:
        'If the parameter accepts only a limited set of values, the allowed set of values. Null if not applicable.',
    }),
    required: Type.Integer({
      minimum: 0,
      maximum: 1,
      description: 'A flag indicating if the parameter is optional.',
    }),
    type: Type.Union(
      [
        Type.Literal('query'),
        Type.Literal('header'),
        Type.Literal('uri'),
        Type.Literal('path'),
        Type.Literal('body'),
      ],
      { description: 'The type of the parameter, indicating its location in the HTTP request.' },
    ),
  },
  { ref: 'EntryPointParameter' },
)

export type EntryPointParameter = Static<typeof EntryPointParameterSchema>

export const EntryPointSchema = Type.Object(
  {
    content_types: Type.Array(Type.String(), {
      description: 'The supported MIME type(s) for an EntryPoint response.',
    }),
    description: Type.String({
      description: 'A short description of the action. Optional - may be null.',
    }),
    encoding_types: Type.Array(Type.String(), {
      description: 'The supported MIME type(s) for an EntryPoint request. Null if not applicable.',
    }),
    http_method: Type.Union(
      [Type.Literal('GET'), Type.Literal('PUT'), Type.Literal('POST'), Type.Literal('DELETE')],
      { description: 'The HTTP method used by the EntryPoint.' },
    ),
    name: Type.String({
      description:
        "A word or short phrase to be used as the action's display name. Optional - may be null.",
    }),
    parameters: Type.Array(EntryPointParameterSchema, {
      description: 'Descriptions of the EntryPoint parameters. Null if not applicable.',
    }),
    url: Type.String({
      format: 'uri',
      description: 'The EntryPoint URL. It will be non-null if url_template is null.',
    }),
    url_template: Type.String({
      description:
        "The EntryPoint's URL template. Only required if the entry point URL is parameterized. Property 'url' will be null if url_template is non-null.",
    }),
  },
  { ref: 'EntryPoint' },
)

export type EntryPoint = Static<typeof EntryPointSchema>

export const ActionDescriptionSchema = Type.Object(
  {
    action_id: Type.String({ description: 'A unique one word identifier for the action.' }),
    description: Type.Optional(Type.String({ description: 'A short description of the action.' })),
    entry_point: EntryPointSchema,
  },
  { ref: 'ActionDescription' },
)

export type ActionDescription = Static<typeof ActionDescriptionSchema>

export const ActionHelpSchema = Type.Object(
  {
    action_id: Type.String({ description: 'A unique one word identifier for the action.' }),
    help_text: Type.String({ description: 'The help text for the action.' }),
    service_id: Type.String({ description: 'A unique one word identifier for the service.' }),
  },
  { ref: 'ActionHelp' },
)

export type ActionHelp = Static<typeof ActionHelpSchema>

export const ActionHelpResponseSchema = Type.Object(
  {
    api: Type.String({ description: 'The path of the REST API method' }),
    method: Type.String({ description: 'The name of the REST API method' }),
    response: ActionHelpSchema,
    status: Type.Optional(Type.Literal('success', { default: 'success' })),
  },
  { ref: 'ActionHelpResponse' },
)

export type ActionHelpResponse = Static<typeof ActionHelpResponseSchema>

export const DescribeActionResponseSchema = Type.Object(
  {
    api: Type.String({ description: 'The path of the REST API method' }),
    method: Type.String({ description: 'The name of the REST API method' }),
    response: ActionDescriptionSchema,
    status: Type.Optional(Type.Literal('success', { default: 'success' })),
  },
  { ref: 'DescribeActionResponse' },
)

export type DescribeActionResponse = Static<typeof DescribeActionResponseSchema>

export const ServiceDescriptionSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'A short description of the service.' })),
    import_source_uri: Type.String({
      format: 'uri',
      description:
        'The URI of the source service description document used to load the service into OSDB.',
    }),
    service_id: Type.String({ description: 'A unique one word identifier for the service.' }),
    service_name: Type.String({ description: 'A word or phrase naming the service.' }),
  },
  { ref: 'ServiceDescription' },
)

export type ServiceDescription = Static<typeof ServiceDescriptionSchema>

export const DescribeServiceResponseSchema = Type.Object(
  {
    api: Type.String({ description: 'The path of the REST API method' }),
    method: Type.String({ description: 'The name of the REST API method' }),
    response: ServiceDescriptionSchema,
    status: Type.Optional(Type.Literal('success', { default: 'success' })),
  },
  { ref: 'DescribeServiceResponse' },
)

export type DescribeServiceResponse = Static<typeof DescribeServiceResponseSchema>

export const ErrorModelSchema = Type.Object(
  {
    api: Type.Optional(
      Type.String({ description: 'The path of the REST API method reporting the error' }),
    ),
    method: Type.Optional(
      Type.String({ description: 'The name of the REST API method reporting the error' }),
    ),
    response: Type.Optional(Type.String({ description: 'A message describing the error' })),
    status: Type.Optional(Type.Literal('error', { default: 'error' })),
  },
  { ref: 'ErrorModel' },
)

export type ErrorModel = Static<typeof ErrorModelSchema>

export const ExecBodySchema = Type.Object(
  {
    action_specific_property1: Type.Optional(
      Type.String({
        description:
          'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
      }),
    ),
    action_specific_property2: Type.Optional(
      Type.String({
        description:
          'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
      }),
    ),
    'osdb:body_data_encoding': Type.Optional(
      Type.String({
        description:
          'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
      }),
    ),
    'osdb:body_data_raw': Type.Optional(
      Type.String({
        description:
          'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
      }),
    ),
    'osdb:body_data_src_url': Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
      }),
    ),
    'osdb:output_type': Type.Optional(
      Type.Union(
        [Type.Literal('url_only'), Type.Literal('generate_rdf'), Type.Literal('display_rdf')],
        {
          description:
            'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
        },
      ),
    ),
    'osdb:response_format': Type.Optional(
      Type.String({
        description:
          "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
      }),
    ),
  },
  { ref: 'ExecBody' },
)

export type ExecBody = Static<typeof ExecBodySchema>

export const ListActionsResponseSchema = Type.Object(
  {
    api: Type.String({ description: 'The path of the REST API method' }),
    method: Type.String({ description: 'The name of the REST API method' }),
    response: Type.Array(ActionDescriptionSchema),
    status: Type.Optional(Type.Literal('success', { default: 'success' })),
  },
  { ref: 'ListActionsResponse' },
)

export type ListActionsResponse = Static<typeof ListActionsResponseSchema>

export const ListServicesResponseSchema = Type.Object(
  {
    api: Type.String({ description: 'The path of the REST API method' }),
    method: Type.String({ description: 'The name of the REST API method' }),
    response: Type.Array(ServiceDescriptionSchema),
    status: Type.Optional(Type.Literal('success', { default: 'success' })),
  },
  { ref: 'ListServicesResponse' },
)

export type ListServicesResponse = Static<typeof ListServicesResponseSchema>

export const LoginResponseSchema = Type.Object(
  {
    api: Type.String({ description: 'The path of the REST API method' }),
    method: Type.String({ description: 'The name of the REST API method' }),
    response: Type.Object({
      user: Type.String({ description: 'The WebID of the user who has logged in.' }),
    }),
    status: Type.Optional(Type.Literal('success', { default: 'success' })),
  },
  { ref: 'LoginResponse' },
)

export type LoginResponse = Static<typeof LoginResponseSchema>

export const LogoutResponseSchema = Type.Object(
  {
    api: Type.String({ description: 'The path of the REST API method' }),
    method: Type.String({ description: 'The name of the REST API method' }),
    response: Type.Object({
      user: Type.String({ description: 'The WebID of the user who has logged out.' }),
    }),
    status: Type.Optional(Type.Literal('success', { default: 'success' })),
  },
  { ref: 'LogoutResponse' },
)

export type LogoutResponse = Static<typeof LogoutResponseSchema>

import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const EntryPointParameterSchema = Schema.Struct({
  description: Schema.String.annotate({
    description:
      'A short description of the parameter for use in the OSDB Action Console. Optional - may be null.',
  }),
  display_name: Schema.String.annotate({
    description: "The parameter's display name in the OSDB Action Console. Optional - may be null.",
  }),
  parameter_name: Schema.String.annotate({
    description:
      'The parameter name as present in the HTTP request. e.g. the key name in a query string key-value pair.',
  }),
  permitted_values: Schema.Array(Schema.String).annotate({
    description:
      'If the parameter accepts only a limited set of values, the allowed set of values. Null if not applicable.',
  }),
  required: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'A flag indicating if the parameter is optional.' }),
  type: Schema.Literals(['query', 'header', 'uri', 'path', 'body']).annotate({
    description: 'The type of the parameter, indicating its location in the HTTP request.',
  }),
})

export type EntryPointParameter = Schema.Schema.Type<typeof EntryPointParameterSchema>

export const EntryPointSchema = Schema.Struct({
  content_types: Schema.Array(Schema.String).annotate({
    description: 'The supported MIME type(s) for an EntryPoint response.',
  }),
  description: Schema.String.annotate({
    description: 'A short description of the action. Optional - may be null.',
  }),
  encoding_types: Schema.Array(Schema.String).annotate({
    description: 'The supported MIME type(s) for an EntryPoint request. Null if not applicable.',
  }),
  http_method: Schema.Literals(['GET', 'PUT', 'POST', 'DELETE']).annotate({
    description: 'The HTTP method used by the EntryPoint.',
  }),
  name: Schema.String.annotate({
    description:
      "A word or short phrase to be used as the action's display name. Optional - may be null.",
  }),
  parameters: Schema.Array(EntryPointParameterSchema).annotate({
    description: 'Descriptions of the EntryPoint parameters. Null if not applicable.',
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The EntryPoint URL. It will be non-null if url_template is null.',
  }),
  url_template: Schema.String.annotate({
    description:
      "The EntryPoint's URL template. Only required if the entry point URL is parameterized. Property 'url' will be null if url_template is non-null.",
  }),
})

export type EntryPoint = Schema.Schema.Type<typeof EntryPointSchema>

export const ActionDescriptionSchema = Schema.Struct({
  action_id: Schema.String.annotate({
    description: 'A unique one word identifier for the action.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the action.' }),
  ),
  entry_point: EntryPointSchema,
})

export type ActionDescription = Schema.Schema.Type<typeof ActionDescriptionSchema>

export const ActionHelpSchema = Schema.Struct({
  action_id: Schema.String.annotate({
    description: 'A unique one word identifier for the action.',
  }),
  help_text: Schema.String.annotate({ description: 'The help text for the action.' }),
  service_id: Schema.String.annotate({
    description: 'A unique one word identifier for the service.',
  }),
})

export type ActionHelp = Schema.Schema.Type<typeof ActionHelpSchema>

export const ActionHelpResponseSchema = Schema.Struct({
  api: Schema.String.annotate({ description: 'The path of the REST API method' }),
  method: Schema.String.annotate({ description: 'The name of the REST API method' }),
  response: ActionHelpSchema,
  status: Schema.Literal('success').pipe(Schema.withDecodingDefault(Effect.succeed('success'))),
})

export type ActionHelpResponse = Schema.Schema.Type<typeof ActionHelpResponseSchema>

export const DescribeActionResponseSchema = Schema.Struct({
  api: Schema.String.annotate({ description: 'The path of the REST API method' }),
  method: Schema.String.annotate({ description: 'The name of the REST API method' }),
  response: ActionDescriptionSchema,
  status: Schema.Literal('success').pipe(Schema.withDecodingDefault(Effect.succeed('success'))),
})

export type DescribeActionResponse = Schema.Schema.Type<typeof DescribeActionResponseSchema>

export const ServiceDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the service.' }),
  ),
  import_source_uri: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({
    description:
      'The URI of the source service description document used to load the service into OSDB.',
  }),
  service_id: Schema.String.annotate({
    description: 'A unique one word identifier for the service.',
  }),
  service_name: Schema.String.annotate({ description: 'A word or phrase naming the service.' }),
})

export type ServiceDescription = Schema.Schema.Type<typeof ServiceDescriptionSchema>

export const DescribeServiceResponseSchema = Schema.Struct({
  api: Schema.String.annotate({ description: 'The path of the REST API method' }),
  method: Schema.String.annotate({ description: 'The name of the REST API method' }),
  response: ServiceDescriptionSchema,
  status: Schema.Literal('success').pipe(Schema.withDecodingDefault(Effect.succeed('success'))),
})

export type DescribeServiceResponse = Schema.Schema.Type<typeof DescribeServiceResponseSchema>

export const ErrorModelSchema = Schema.Struct({
  api: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path of the REST API method reporting the error' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the REST API method reporting the error' }),
  ),
  response: Schema.optionalKey(
    Schema.String.annotate({ description: 'A message describing the error' }),
  ),
  status: Schema.Literal('error').pipe(Schema.withDecodingDefault(Effect.succeed('error'))),
})

export type ErrorModel = Schema.Schema.Type<typeof ErrorModelSchema>

export const ExecBodySchema = Schema.Struct({
  action_specific_property1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
    }),
  ),
  action_specific_property2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
    }),
  ),
  'osdb:body_data_encoding': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
    }),
  ),
  'osdb:body_data_raw': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
    }),
  ),
  'osdb:body_data_src_url': Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
    }),
  ),
  'osdb:output_type': Schema.optionalKey(
    Schema.Literals(['url_only', 'generate_rdf', 'display_rdf']).annotate({
      description:
        'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
    }),
  ),
  'osdb:response_format': Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
    }),
  ),
})

export type ExecBody = Schema.Schema.Type<typeof ExecBodySchema>

export const ListActionsResponseSchema = Schema.Struct({
  api: Schema.String.annotate({ description: 'The path of the REST API method' }),
  method: Schema.String.annotate({ description: 'The name of the REST API method' }),
  response: Schema.Array(ActionDescriptionSchema),
  status: Schema.Literal('success').pipe(Schema.withDecodingDefault(Effect.succeed('success'))),
})

export type ListActionsResponse = Schema.Schema.Type<typeof ListActionsResponseSchema>

export const ListServicesResponseSchema = Schema.Struct({
  api: Schema.String.annotate({ description: 'The path of the REST API method' }),
  method: Schema.String.annotate({ description: 'The name of the REST API method' }),
  response: Schema.Array(ServiceDescriptionSchema),
  status: Schema.Literal('success').pipe(Schema.withDecodingDefault(Effect.succeed('success'))),
})

export type ListServicesResponse = Schema.Schema.Type<typeof ListServicesResponseSchema>

export const LoginResponseSchema = Schema.Struct({
  api: Schema.String.annotate({ description: 'The path of the REST API method' }),
  method: Schema.String.annotate({ description: 'The name of the REST API method' }),
  response: Schema.Struct({
    user: Schema.String.annotate({ description: 'The WebID of the user who has logged in.' }),
  }),
  status: Schema.Literal('success').pipe(Schema.withDecodingDefault(Effect.succeed('success'))),
})

export type LoginResponse = Schema.Schema.Type<typeof LoginResponseSchema>

export const LogoutResponseSchema = Schema.Struct({
  api: Schema.String.annotate({ description: 'The path of the REST API method' }),
  method: Schema.String.annotate({ description: 'The name of the REST API method' }),
  response: Schema.Struct({
    user: Schema.String.annotate({ description: 'The WebID of the user who has logged out.' }),
  }),
  status: Schema.Literal('success').pipe(Schema.withDecodingDefault(Effect.succeed('success'))),
})

export type LogoutResponse = Schema.Schema.Type<typeof LogoutResponseSchema>

export const getApiV1ActionsServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(ListActionsResponseSchema),
})

export const getApiV1ActionsServiceIdActionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, actionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeActionResponseSchema),
})

export const postApiV1ActionsServiceIdActionIdExecHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, actionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ExecBodySchema),
})

export const getApiV1ActionsServiceIdActionIdHelpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, actionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionHelpResponseSchema),
})

export const getApiV1LoginHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LoginResponseSchema),
})

export const getApiV1LogoutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LogoutResponseSchema),
})

export const getApiV1ServicesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListServicesResponseSchema),
})

export const postApiV1ServicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      service_description_url: Schema.String.annotate({
        description: 'The URL of the resource containing the service description to load.',
      }),
      service_moniker: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.String.annotate({ description: 'The path of the REST API method' }),
      method: Schema.String.annotate({ description: 'The name of the REST API method' }),
      response: Schema.String.annotate({ description: 'Confirmation message' }),
      status: Schema.Literal('success').pipe(Schema.withDecodingDefault(Effect.succeed('success'))),
    }),
  ),
})

export const getApiV1ServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(DescribeServiceResponseSchema),
})

export const deleteApiV1ServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.String.annotate({ description: 'The path of the REST API method' }),
      method: Schema.String.annotate({ description: 'The name of the REST API method' }),
      response: Schema.String.annotate({ description: 'Confirmation message' }),
      status: Schema.Literal('success').pipe(Schema.withDecodingDefault(Effect.succeed('success'))),
    }),
  ),
})

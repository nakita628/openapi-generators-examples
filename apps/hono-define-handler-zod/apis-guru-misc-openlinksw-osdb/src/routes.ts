import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EntryPointParameterSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'A short description of the parameter for use in the OSDB Action Console. Optional - may be null.',
    }),
  display_name: z
    .string()
    .meta({
      description:
        "The parameter's display name in the OSDB Action Console. Optional - may be null.",
    }),
  parameter_name: z
    .string()
    .meta({
      description:
        'The parameter name as present in the HTTP request. e.g. the key name in a query string key-value pair.',
    }),
  permitted_values: z
    .array(z.string())
    .meta({
      description:
        'If the parameter accepts only a limited set of values, the allowed set of values. Null if not applicable.',
    }),
  required: z
    .int32()
    .min(0)
    .max(1)
    .meta({ description: 'A flag indicating if the parameter is optional.' }),
  type: z
    .enum(['query', 'header', 'uri', 'path', 'body'])
    .meta({
      description: 'The type of the parameter, indicating its location in the HTTP request.',
    }),
})

export type EntryPointParameter = z.infer<typeof EntryPointParameterSchema>

export const EntryPointSchema = z.object({
  content_types: z
    .array(z.string())
    .meta({ description: 'The supported MIME type(s) for an EntryPoint response.' }),
  description: z
    .string()
    .meta({ description: 'A short description of the action. Optional - may be null.' }),
  encoding_types: z
    .array(z.string())
    .meta({
      description: 'The supported MIME type(s) for an EntryPoint request. Null if not applicable.',
    }),
  http_method: z
    .enum(['GET', 'PUT', 'POST', 'DELETE'])
    .meta({ description: 'The HTTP method used by the EntryPoint.' }),
  name: z
    .string()
    .meta({
      description:
        "A word or short phrase to be used as the action's display name. Optional - may be null.",
    }),
  parameters: z
    .array(EntryPointParameterSchema)
    .meta({ description: 'Descriptions of the EntryPoint parameters. Null if not applicable.' }),
  url: z
    .url()
    .meta({ description: 'The EntryPoint URL. It will be non-null if url_template is null.' }),
  url_template: z
    .string()
    .meta({
      description:
        "The EntryPoint's URL template. Only required if the entry point URL is parameterized. Property 'url' will be null if url_template is non-null.",
    }),
})

export type EntryPoint = z.infer<typeof EntryPointSchema>

export const ActionDescriptionSchema = z.object({
  action_id: z.string().meta({ description: 'A unique one word identifier for the action.' }),
  description: z
    .string()
    .meta({ description: 'A short description of the action.' })
    .exactOptional(),
  entry_point: EntryPointSchema,
})

export type ActionDescription = z.infer<typeof ActionDescriptionSchema>

export const ActionHelpSchema = z.object({
  action_id: z.string().meta({ description: 'A unique one word identifier for the action.' }),
  help_text: z.string().meta({ description: 'The help text for the action.' }),
  service_id: z.string().meta({ description: 'A unique one word identifier for the service.' }),
})

export type ActionHelp = z.infer<typeof ActionHelpSchema>

export const ActionHelpResponseSchema = z.object({
  api: z.string().meta({ description: 'The path of the REST API method' }),
  method: z.string().meta({ description: 'The name of the REST API method' }),
  response: ActionHelpSchema,
  status: z.literal('success').default('success'),
})

export type ActionHelpResponse = z.infer<typeof ActionHelpResponseSchema>

export const DescribeActionResponseSchema = z.object({
  api: z.string().meta({ description: 'The path of the REST API method' }),
  method: z.string().meta({ description: 'The name of the REST API method' }),
  response: ActionDescriptionSchema,
  status: z.literal('success').default('success'),
})

export type DescribeActionResponse = z.infer<typeof DescribeActionResponseSchema>

export const ServiceDescriptionSchema = z.object({
  description: z
    .string()
    .meta({ description: 'A short description of the service.' })
    .exactOptional(),
  import_source_uri: z
    .url()
    .meta({
      description:
        'The URI of the source service description document used to load the service into OSDB.',
    }),
  service_id: z.string().meta({ description: 'A unique one word identifier for the service.' }),
  service_name: z.string().meta({ description: 'A word or phrase naming the service.' }),
})

export type ServiceDescription = z.infer<typeof ServiceDescriptionSchema>

export const DescribeServiceResponseSchema = z.object({
  api: z.string().meta({ description: 'The path of the REST API method' }),
  method: z.string().meta({ description: 'The name of the REST API method' }),
  response: ServiceDescriptionSchema,
  status: z.literal('success').default('success'),
})

export type DescribeServiceResponse = z.infer<typeof DescribeServiceResponseSchema>

export const ErrorModelSchema = z.object({
  api: z
    .string()
    .meta({ description: 'The path of the REST API method reporting the error' })
    .exactOptional(),
  method: z
    .string()
    .meta({ description: 'The name of the REST API method reporting the error' })
    .exactOptional(),
  response: z.string().meta({ description: 'A message describing the error' }).exactOptional(),
  status: z.literal('error').default('error').exactOptional(),
})

export type ErrorModel = z.infer<typeof ErrorModelSchema>

export const ExecBodySchema = z.object({
  action_specific_property1: z
    .string()
    .meta({
      description:
        'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
    })
    .exactOptional(),
  action_specific_property2: z
    .string()
    .meta({
      description:
        'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
    })
    .exactOptional(),
  'osdb:body_data_encoding': z
    .string()
    .meta({
      description:
        'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
    })
    .exactOptional(),
  'osdb:body_data_raw': z
    .string()
    .meta({
      description:
        'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
    })
    .exactOptional(),
  'osdb:body_data_src_url': z
    .url()
    .meta({
      description:
        'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
    })
    .exactOptional(),
  'osdb:output_type': z
    .enum(['url_only', 'generate_rdf', 'display_rdf'])
    .meta({
      description:
        'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
    })
    .exactOptional(),
  'osdb:response_format': z
    .string()
    .meta({
      description:
        "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
    })
    .exactOptional(),
})

export type ExecBody = z.infer<typeof ExecBodySchema>

export const ListActionsResponseSchema = z.object({
  api: z.string().meta({ description: 'The path of the REST API method' }),
  method: z.string().meta({ description: 'The name of the REST API method' }),
  response: z.array(ActionDescriptionSchema),
  status: z.literal('success').default('success'),
})

export type ListActionsResponse = z.infer<typeof ListActionsResponseSchema>

export const ListServicesResponseSchema = z.object({
  api: z.string().meta({ description: 'The path of the REST API method' }),
  method: z.string().meta({ description: 'The name of the REST API method' }),
  response: z.array(ServiceDescriptionSchema),
  status: z.literal('success').default('success'),
})

export type ListServicesResponse = z.infer<typeof ListServicesResponseSchema>

export const LoginResponseSchema = z.object({
  api: z.string().meta({ description: 'The path of the REST API method' }),
  method: z.string().meta({ description: 'The name of the REST API method' }),
  response: z.object({
    user: z.string().meta({ description: 'The WebID of the user who has logged in.' }),
  }),
  status: z.literal('success').default('success'),
})

export type LoginResponse = z.infer<typeof LoginResponseSchema>

export const LogoutResponseSchema = z.object({
  api: z.string().meta({ description: 'The path of the REST API method' }),
  method: z.string().meta({ description: 'The name of the REST API method' }),
  response: z.object({
    user: z.string().meta({ description: 'The WebID of the user who has logged out.' }),
  }),
  status: z.literal('success').default('success'),
})

export type LogoutResponse = z.infer<typeof LogoutResponseSchema>

export const getApiV1ActionsServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: ListActionsResponseSchema,
})

export const getApiV1ActionsServiceIdActionIdHandler = defineHandler({
  param: z.object({ serviceId: z.string(), actionId: z.string() }),
  response: DescribeActionResponseSchema,
})

export const postApiV1ActionsServiceIdActionIdExecHandler = defineHandler({
  param: z.object({ serviceId: z.string(), actionId: z.string() }),
  json: ExecBodySchema,
})

export const getApiV1ActionsServiceIdActionIdHelpHandler = defineHandler({
  param: z.object({ serviceId: z.string(), actionId: z.string() }),
  response: ActionHelpResponseSchema,
})

export const getApiV1LoginHandler = defineHandler({ response: LoginResponseSchema })

export const getApiV1LogoutHandler = defineHandler({ response: LogoutResponseSchema })

export const getApiV1ServicesHandler = defineHandler({ response: ListServicesResponseSchema })

export const postApiV1ServicesHandler = defineHandler({
  json: z.object({
    service_description_url: z
      .string()
      .meta({ description: 'The URL of the resource containing the service description to load.' }),
    service_moniker: z
      .string()
      .meta({
        description:
          'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
      })
      .exactOptional(),
  }),
  response: z.object({
    api: z.string().meta({ description: 'The path of the REST API method' }),
    method: z.string().meta({ description: 'The name of the REST API method' }),
    response: z.string().meta({ description: 'Confirmation message' }),
    status: z.literal('success').default('success'),
  }),
})

export const getApiV1ServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: DescribeServiceResponseSchema,
})

export const deleteApiV1ServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: z.object({
    api: z.string().meta({ description: 'The path of the REST API method' }),
    method: z.string().meta({ description: 'The name of the REST API method' }),
    response: z.string().meta({ description: 'Confirmation message' }),
    status: z.literal('success').default('success'),
  }),
})

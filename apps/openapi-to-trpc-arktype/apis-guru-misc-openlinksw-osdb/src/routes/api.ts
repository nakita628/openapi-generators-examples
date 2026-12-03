import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionHelpResponseSchema,
  DescribeActionResponseSchema,
  DescribeServiceResponseSchema,
  ListActionsResponseSchema,
  ListServicesResponseSchema,
  LoginResponseSchema,
  LogoutResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1ActionsServiceId: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(ListActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActionsServiceIdActionId: t.procedure
    .input(type({ serviceId: 'string', actionId: 'string' }))
    .output(DescribeActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActionsServiceIdActionIdExec: t.procedure
    .input(
      type({
        serviceId: 'string',
        actionId: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActionsServiceIdActionIdHelp: t.procedure
    .input(type({ serviceId: 'string', actionId: 'string' }))
    .output(ActionHelpResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Login: t.procedure.output(LoginResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Logout: t.procedure.output(LogoutResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Services: t.procedure.output(ListServicesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Services: t.procedure
    .input(
      type({
        service_description_url: type('string').describe(
          'The URL of the resource containing the service description to load.',
        ),
        'service_moniker?': type('string').describe(
          'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
        ),
      }),
    )
    .output(
      type({
        api: type('string').describe('The path of the REST API method'),
        method: type('string').describe('The name of the REST API method'),
        response: type('string').describe('Confirmation message'),
        status: "'success'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServicesServiceId: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(DescribeServiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServicesServiceId: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(
      type({
        api: type('string').describe('The path of the REST API method'),
        method: type('string').describe('The name of the REST API method'),
        response: type('string').describe('Confirmation message'),
        status: "'success'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

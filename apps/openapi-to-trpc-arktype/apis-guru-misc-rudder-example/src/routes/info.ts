import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiEndpointsSchema, ApiVersionSchema, ApiVersionsSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      type({
        action: type("'apiGeneralInformations'").describe('The id of the action'),
        data: type({
          availableVersions: type(ApiVersionsSchema).array(),
          documentation: type('string').describe('Link to Rudder API description'),
          endpoints: type(ApiEndpointsSchema).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoDetailsEndpointName: t.procedure
    .input(type({ endpointName: 'string' }))
    .output(
      type({
        action: type("'apiInformations'").describe('The id of the action'),
        data: type({
          documentation: type('string').describe('Link to Rudder API description'),
          endpointName: type('string').describe(
            'The endpoint name as key and the endpoint description as value',
          ),
          endpoints: type(
            type({ 'httpVerb?': 'unknown', 'version?': ApiVersionSchema }).describe(
              'Supported path and version for that endpoint',
            ),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoSectionId: t.procedure
    .input(type({ sectionId: 'string' }))
    .output(
      type({
        action: type("'apiSubInformations'").describe('The id of the action'),
        data: type({
          availableVersions: type(ApiVersionsSchema).array(),
          documentation: type('string').describe('Link to Rudder API description'),
          endpoints: type(ApiEndpointsSchema).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

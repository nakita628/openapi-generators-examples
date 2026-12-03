import { t, type UnwrapSchema } from 'elysia'
import { ApiEndpointsSchema, ApiVersionSchema, ApiVersionsSchema } from '../../components/schemas'

export const InfoModel = {
  apiGeneralInformationsResponse200: t.Object({
    action: t.Literal('apiGeneralInformations', { description: 'The id of the action' }),
    data: t.Object({
      availableVersions: t.Array(ApiVersionsSchema),
      documentation: t.String({ description: 'Link to Rudder API description' }),
      endpoints: t.Array(ApiEndpointsSchema),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  apiInformationsParams: t.Object({ endpointName: t.String({ example: 'listAcceptedNodes' }) }),
  apiInformationsResponse200: t.Object({
    action: t.Literal('apiInformations', { description: 'The id of the action' }),
    data: t.Object({
      documentation: t.String({ description: 'Link to Rudder API description' }),
      endpointName: t.String({
        description: 'The endpoint name as key and the endpoint description as value',
      }),
      endpoints: t.Array(
        t.Object(
          { httpVerb: t.Optional(t.Unknown()), version: t.Optional(ApiVersionSchema) },
          {
            example:
              '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
            description: 'Supported path and version for that endpoint',
          },
        ),
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  apiSubInformationsParams: t.Object({ sectionId: t.String({ example: 'nodes' }) }),
  apiSubInformationsResponse200: t.Object({
    action: t.Literal('apiSubInformations', { description: 'The id of the action' }),
    data: t.Object({
      availableVersions: t.Array(ApiVersionsSchema),
      documentation: t.String({ description: 'Link to Rudder API description' }),
      endpoints: t.Array(ApiEndpointsSchema),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type InfoModel = { [k in keyof typeof InfoModel]: UnwrapSchema<(typeof InfoModel)[k]> }

import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  listActionsParams: t.Object({ serviceId: t.String() }),
  describeActionParams: t.Object({ serviceId: t.String(), actionId: t.String() }),
  executeActionParams: t.Object({ serviceId: t.String(), actionId: t.String() }),
  actionHelpParams: t.Object({ serviceId: t.String(), actionId: t.String() }),
  loadServiceBody: t.Object({
    service_description_url: t.String({
      description: 'The URL of the resource containing the service description to load.',
    }),
    service_moniker: t.Optional(
      t.String({
        description:
          'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
      }),
    ),
  }),
  loadServiceResponse200: t.Object({
    api: t.String({ description: 'The path of the REST API method' }),
    method: t.String({ description: 'The name of the REST API method' }),
    response: t.String({ description: 'Confirmation message' }),
    status: t.Literal('success', { default: 'success' }),
  }),
  describeServiceParams: t.Object({ serviceId: t.String() }),
  unloadServiceParams: t.Object({ serviceId: t.String() }),
  unloadServiceResponse200: t.Object({
    api: t.String({ description: 'The path of the REST API method' }),
    method: t.String({ description: 'The name of the REST API method' }),
    response: t.String({ description: 'Confirmation message' }),
    status: t.Literal('success', { default: 'success' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }

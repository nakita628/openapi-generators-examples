import { Elysia } from 'elysia'
import {
  ComponentTypeRepresentationSchema,
  ConfigPropertyRepresentationSchema,
} from '../../components/schemas'
import { ClientRegistrationPolicyModel } from './model'

export const clientRegistrationPolicy = new Elysia()
  .model({
    ComponentTypeRepresentation: ComponentTypeRepresentationSchema,
    ConfigPropertyRepresentation: ConfigPropertyRepresentationSchema,
  })
  .get('/:realm/client-registration-policy/providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientRegistrationPolicyModel.getByRealmClientRegistrationPolicyProvidersParams,
    response: {
      '2XX': ClientRegistrationPolicyModel.getByRealmClientRegistrationPolicyProvidersResponse2XX,
    },
    detail: {
      tags: ['Client Registration Policy'],
      summary: 'Base path for retrieve providers with the configProperties properly filled',
      operationId: 'getByRealmClientRegistrationPolicyProviders',
    },
  })

import { Elysia, t } from 'elysia'
import { BooleanSchema, TLSSecurityPolicySchema } from '../../components/schemas'
import { ActionUpdatedomainendpointoptionsModel } from './model'

export const actionUpdatedomainendpointoptions = new Elysia()
  .model({ Boolean: BooleanSchema, TLSSecurityPolicy: TLSSecurityPolicySchema })
  .get('/#Action=UpdateDomainEndpointOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatedomainendpointoptionsModel.GET_UpdateDomainEndpointOptionsQuery,
    headers: ActionUpdatedomainendpointoptionsModel.GET_UpdateDomainEndpointOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Updates the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_UpdateDomainEndpointOptions',
    },
  })
  .post('/#Action=UpdateDomainEndpointOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatedomainendpointoptionsModel.POST_UpdateDomainEndpointOptionsQuery,
    headers: ActionUpdatedomainendpointoptionsModel.POST_UpdateDomainEndpointOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Updates the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_UpdateDomainEndpointOptions',
    },
  })

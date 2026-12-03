import { Elysia, t } from 'elysia'
import {
  VtexMapperRegistrationSchema,
  SendCategoryMappingToVtexMapperSchema,
} from '../../components/schemas'
import { PortalVtexcommercestableComBrModel } from './model'

export const portalVtexcommercestableComBr = new Elysia()
  .model({
    VtexMapperRegistration: VtexMapperRegistrationSchema,
    SendCategoryMappingToVtexMapper: SendCategoryMappingToVtexMapperSchema,
  })
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/:id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: PortalVtexcommercestableComBrModel.sendCategoryMappingVtexMapperParams,
      headers: PortalVtexcommercestableComBrModel.sendCategoryMappingVtexMapperHeaders,
      body: 'SendCategoryMappingToVtexMapper',
      response: { 200: t.Void() },
      detail: {
        tags: ['External Marketplace'],
        summary: 'Send Category Mapping to VTEX Mapper',
        description:
          "Mapping categories guarantees that the VTEX category tree has a correct association with the marketplace’s category tree. \n\nTo perform this association, VTEX made VTEX Mapper available. It is a tool integrated to the VTEX platform that allows the user to relate categories created in VTEX to categories from the marketplace. \n\nThis endpoint allows connectors to send the marketplace's category tree mapped in the integration. \n\nConnectors should send the payload compacted in .gzip format. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
        operationId: 'send-category-mapping-vtex-mapper',
      },
    },
  )
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: PortalVtexcommercestableComBrModel.vtexMapperRegistrationQuery,
      headers: PortalVtexcommercestableComBrModel.vtexMapperRegistrationHeaders,
      body: 'VtexMapperRegistration',
      response: { 200: t.Void() },
      detail: {
        tags: ['External Marketplace'],
        summary: 'VTEX Mapper Registration',
        description:
          'Mapping categories guarantees that the VTEX category tree has a correct association with the marketplace’s category tree. \n\nTo perform this association, VTEX made VTEX Mapper available. It is a tool integrated to the VTEX platform that allows the user to relate categories created in VTEX to categories from the marketplace. \n\nThis endpoint allows connectors to register the external marketplace integration in VTEX Mapper. \n\nIn case VTEX Mapper detects an error and the call fails, the connector should check if mandatory information was sent correctly. Ex. are URLs correctly registered in the properties categoryTreeEndPoint and mappingEndPoint? \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).',
        operationId: 'vtex-mapper-registration',
      },
    },
  )

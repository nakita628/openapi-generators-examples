import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { VtexMapperRegistrationSchema, SendCategoryMappingToVtexMapperSchema } from '../components'

export const portalVtexcommercestableComBrHandler = new Hono()
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/:id',
    describeRoute({
      deprecated: false,
      description:
        "Mapping categories guarantees that the VTEX category tree has a correct association with the marketplace’s category tree. \n\nTo perform this association, VTEX made VTEX Mapper available. It is a tool integrated to the VTEX platform that allows the user to relate categories created in VTEX to categories from the marketplace. \n\nThis endpoint allows connectors to send the marketplace's category tree mapped in the integration. \n\nConnectors should send the payload compacted in .gzip format. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
      operationId: 'send-category-mapping-vtex-mapper',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Send Category Mapping to VTEX Mapper',
      tags: ['External Marketplace'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SendCategoryMappingToVtexMapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    describeRoute({
      deprecated: false,
      description:
        'Mapping categories guarantees that the VTEX category tree has a correct association with the marketplace’s category tree. \n\nTo perform this association, VTEX made VTEX Mapper available. It is a tool integrated to the VTEX platform that allows the user to relate categories created in VTEX to categories from the marketplace. \n\nThis endpoint allows connectors to register the external marketplace integration in VTEX Mapper. \n\nIn case VTEX Mapper detects an error and the call fails, the connector should check if mandatory information was sent correctly. Ex. are URLs correctly registered in the properties categoryTreeEndPoint and mappingEndPoint? \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).',
      operationId: 'vtex-mapper-registration',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'VTEX Mapper Registration',
      tags: ['External Marketplace'],
    }),
    validator('query', type({ an: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', VtexMapperRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )

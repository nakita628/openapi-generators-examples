import { Hono } from 'hono'
import {
  getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesHandler,
  putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesHandler,
  getV20190125MeshesHandler,
  putV20190125MeshesHandler,
  getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesHandler,
  putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesHandler,
  getV20190125MeshesMeshNameVirtualGatewaysHandler,
  putV20190125MeshesMeshNameVirtualGatewaysHandler,
  getV20190125MeshesMeshNameVirtualNodesHandler,
  putV20190125MeshesMeshNameVirtualNodesHandler,
  getV20190125MeshesMeshNameVirtualRoutersHandler,
  putV20190125MeshesMeshNameVirtualRoutersHandler,
  getV20190125MeshesMeshNameVirtualServicesHandler,
  putV20190125MeshesMeshNameVirtualServicesHandler,
  getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler,
  putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler,
  deleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler,
  getV20190125MeshesMeshNameHandler,
  putV20190125MeshesMeshNameHandler,
  deleteV20190125MeshesMeshNameHandler,
  getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler,
  putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler,
  deleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler,
  getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler,
  putV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler,
  deleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler,
  getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler,
  putV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler,
  deleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler,
  getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler,
  putV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler,
  deleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler,
  getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler,
  putV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler,
  deleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler,
  getV20190125TagsResourceArnHandler,
  putV20190125TagResourceArnHandler,
  putV20190125UntagResourceArnHandler,
} from '../routes'

export const v20190125Handler = new Hono()
  .get(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes',
    getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes',
    putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes',
    getV20190125MeshesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20190125/meshes',
    putV20190125MeshesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateways',
    getV20190125MeshesMeshNameVirtualGatewaysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateways',
    putV20190125MeshesMeshNameVirtualGatewaysHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualNodes',
    getV20190125MeshesMeshNameVirtualNodesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualNodes',
    putV20190125MeshesMeshNameVirtualNodesHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouters',
    getV20190125MeshesMeshNameVirtualRoutersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouters',
    putV20190125MeshesMeshNameVirtualRoutersHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualServices',
    getV20190125MeshesMeshNameVirtualServicesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualServices',
    putV20190125MeshesMeshNameVirtualServicesHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    deleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes/:meshName',
    getV20190125MeshesMeshNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20190125/meshes/:meshName',
    putV20190125MeshesMeshNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20190125/meshes/:meshName',
    deleteV20190125MeshesMeshNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    deleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    putV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    deleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    putV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    deleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    putV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    deleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    putV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    deleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20190125/tags#resourceArn',
    getV20190125TagsResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20190125/tag#resourceArn',
    putV20190125TagResourceArnHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20190125/untag#resourceArn',
    putV20190125UntagResourceArnHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )

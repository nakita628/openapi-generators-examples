import { Hono } from 'hono'
import {
  postV1BridgesBridgeArnOutputsHandler,
  postV1BridgesBridgeArnSourcesHandler,
  postV1FlowsFlowArnMediaStreamsHandler,
  postV1FlowsFlowArnOutputsHandler,
  postV1FlowsFlowArnSourceHandler,
  postV1FlowsFlowArnVpcInterfacesHandler,
  getV1BridgesHandler,
  postV1BridgesHandler,
  getV1FlowsHandler,
  postV1FlowsHandler,
  getV1GatewaysHandler,
  postV1GatewaysHandler,
  getV1BridgesBridgeArnHandler,
  putV1BridgesBridgeArnHandler,
  deleteV1BridgesBridgeArnHandler,
  getV1FlowsFlowArnHandler,
  putV1FlowsFlowArnHandler,
  deleteV1FlowsFlowArnHandler,
  getV1GatewaysGatewayArnHandler,
  deleteV1GatewaysGatewayArnHandler,
  getV1GatewayInstancesGatewayInstanceArnHandler,
  putV1GatewayInstancesGatewayInstanceArnHandler,
  deleteV1GatewayInstancesGatewayInstanceArnHandler,
  getV1OfferingsOfferingArnHandler,
  postV1OfferingsOfferingArnHandler,
  getV1ReservationsReservationArnHandler,
  postV1FlowsFlowArnEntitlementsHandler,
  getV1EntitlementsHandler,
  getV1GatewayInstancesHandler,
  getV1OfferingsHandler,
  getV1ReservationsHandler,
  putV1BridgesBridgeArnOutputsOutputNameHandler,
  deleteV1BridgesBridgeArnOutputsOutputNameHandler,
  putV1BridgesBridgeArnSourcesSourceNameHandler,
  deleteV1BridgesBridgeArnSourcesSourceNameHandler,
  putV1FlowsFlowArnMediaStreamsMediaStreamNameHandler,
  deleteV1FlowsFlowArnMediaStreamsMediaStreamNameHandler,
  putV1FlowsFlowArnOutputsOutputArnHandler,
  deleteV1FlowsFlowArnOutputsOutputArnHandler,
  putV1FlowsFlowArnSourceSourceArnHandler,
  deleteV1FlowsFlowArnSourceSourceArnHandler,
  deleteV1FlowsFlowArnVpcInterfacesVpcInterfaceNameHandler,
  putV1FlowsFlowArnEntitlementsEntitlementArnHandler,
  deleteV1FlowsFlowArnEntitlementsEntitlementArnHandler,
  postV1FlowsStartFlowArnHandler,
  postV1FlowsStopFlowArnHandler,
  putV1BridgesBridgeArnStateHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/bridges/:bridgeArn/outputs',
    postV1BridgesBridgeArnOutputsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/bridges/:bridgeArn/sources',
    postV1BridgesBridgeArnSourcesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/:flowArn/mediaStreams',
    postV1FlowsFlowArnMediaStreamsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/:flowArn/outputs',
    postV1FlowsFlowArnOutputsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/:flowArn/source',
    postV1FlowsFlowArnSourceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/:flowArn/vpcInterfaces',
    postV1FlowsFlowArnVpcInterfacesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bridges',
    getV1BridgesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/bridges',
    postV1BridgesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows',
    getV1FlowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows',
    postV1FlowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/gateways',
    getV1GatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/gateways',
    postV1GatewaysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bridges/:bridgeArn',
    getV1BridgesBridgeArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/bridges/:bridgeArn',
    putV1BridgesBridgeArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/bridges/:bridgeArn',
    deleteV1BridgesBridgeArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/:flowArn',
    getV1FlowsFlowArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/flows/:flowArn',
    putV1FlowsFlowArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/flows/:flowArn',
    deleteV1FlowsFlowArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/gateways/:gatewayArn',
    getV1GatewaysGatewayArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/gateways/:gatewayArn',
    deleteV1GatewaysGatewayArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/gateway-instances/:gatewayInstanceArn',
    getV1GatewayInstancesGatewayInstanceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/gateway-instances/:gatewayInstanceArn',
    putV1GatewayInstancesGatewayInstanceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/gateway-instances/:gatewayInstanceArn',
    deleteV1GatewayInstancesGatewayInstanceArnHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/offerings/:offeringArn',
    getV1OfferingsOfferingArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/offerings/:offeringArn',
    postV1OfferingsOfferingArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reservations/:reservationArn',
    getV1ReservationsReservationArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/:flowArn/entitlements',
    postV1FlowsFlowArnEntitlementsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/entitlements',
    getV1EntitlementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/gateway-instances',
    getV1GatewayInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/offerings',
    getV1OfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reservations',
    getV1ReservationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/bridges/:bridgeArn/outputs/:outputName',
    putV1BridgesBridgeArnOutputsOutputNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/bridges/:bridgeArn/outputs/:outputName',
    deleteV1BridgesBridgeArnOutputsOutputNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/bridges/:bridgeArn/sources/:sourceName',
    putV1BridgesBridgeArnSourcesSourceNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/bridges/:bridgeArn/sources/:sourceName',
    deleteV1BridgesBridgeArnSourcesSourceNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/flows/:flowArn/mediaStreams/:mediaStreamName',
    putV1FlowsFlowArnMediaStreamsMediaStreamNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/flows/:flowArn/mediaStreams/:mediaStreamName',
    deleteV1FlowsFlowArnMediaStreamsMediaStreamNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/flows/:flowArn/outputs/:outputArn',
    putV1FlowsFlowArnOutputsOutputArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/flows/:flowArn/outputs/:outputArn',
    deleteV1FlowsFlowArnOutputsOutputArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/flows/:flowArn/source/:sourceArn',
    putV1FlowsFlowArnSourceSourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/flows/:flowArn/source/:sourceArn',
    deleteV1FlowsFlowArnSourceSourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/flows/:flowArn/vpcInterfaces/:vpcInterfaceName',
    deleteV1FlowsFlowArnVpcInterfacesVpcInterfaceNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/flows/:flowArn/entitlements/:entitlementArn',
    putV1FlowsFlowArnEntitlementsEntitlementArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/flows/:flowArn/entitlements/:entitlementArn',
    deleteV1FlowsFlowArnEntitlementsEntitlementArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/start/:flowArn',
    postV1FlowsStartFlowArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/stop/:flowArn',
    postV1FlowsStopFlowArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/bridges/:bridgeArn/state',
    putV1BridgesBridgeArnStateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )

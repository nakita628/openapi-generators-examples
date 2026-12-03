import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  CertificateAuthenticationRequestSchema,
  ClientVpnAuthenticationRequestSchema,
  ClientVpnAuthenticationTypeSchema,
  DirectoryServiceAuthenticationRequestSchema,
  FederatedAuthenticationRequestSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateclientvpnendpointModel } from './model'

export const actionCreateclientvpnendpoint = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CertificateAuthenticationRequest: CertificateAuthenticationRequestSchema,
    ClientVpnAuthenticationRequest: ClientVpnAuthenticationRequestSchema,
    ClientVpnAuthenticationType: ClientVpnAuthenticationTypeSchema,
    DirectoryServiceAuthenticationRequest: DirectoryServiceAuthenticationRequestSchema,
    FederatedAuthenticationRequest: FederatedAuthenticationRequestSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateClientVpnEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclientvpnendpointModel.GET_CreateClientVpnEndpointQuery,
    headers: ActionCreateclientvpnendpointModel.GET_CreateClientVpnEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated.',
      operationId: 'GET_CreateClientVpnEndpoint',
    },
  })
  .post('/#Action=CreateClientVpnEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclientvpnendpointModel.POST_CreateClientVpnEndpointQuery,
    headers: ActionCreateclientvpnendpointModel.POST_CreateClientVpnEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated.',
      operationId: 'POST_CreateClientVpnEndpoint',
    },
  })

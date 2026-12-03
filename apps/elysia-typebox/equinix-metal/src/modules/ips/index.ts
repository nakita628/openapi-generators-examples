import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  CoordinatesSchema,
  DeviceMetroSchema,
  ErrorSchema,
  FacilitySchema,
  FacilityFeaturesInnerSchema,
  HrefSchema,
  IPAssignmentSchema,
  IPAssignmentUpdateInputSchema,
  IPAssignmentMetroSchema,
  IPAssignmentStateSchema,
  IPAssignmentTypeSchema,
  IPAvailabilitiesListSchema,
  IPReservationSchema,
  IPReservationFacilitySchema,
  IPReservationMetroSchema,
  IPReservationTypeSchema,
  MetalGatewayLiteSchema,
  MetalGatewayStateSchema,
  MetroSchema,
  OrganizationSchema,
  ParentBlockSchema,
  ProjectSchema,
  ProjectTypeSchema,
  UserSchema,
  VrfSchema,
  VrfIpReservationSchema,
  VrfIpReservationTypeSchema,
  VrfVirtualCircuitSchema,
  VrfVirtualCircuitStatusSchema,
  FindIPAddressById200ResponseSchema,
} from '../../components/schemas'
import { IpsModel } from './model'

export const ips = new Elysia()
  .model({
    Address: AddressSchema,
    Coordinates: CoordinatesSchema,
    DeviceMetro: DeviceMetroSchema,
    Error: ErrorSchema,
    Facility: FacilitySchema,
    FacilityFeaturesInner: FacilityFeaturesInnerSchema,
    Href: HrefSchema,
    IPAssignment: IPAssignmentSchema,
    IPAssignmentUpdateInput: IPAssignmentUpdateInputSchema,
    IPAssignmentMetro: IPAssignmentMetroSchema,
    IPAssignmentState: IPAssignmentStateSchema,
    IPAssignmentType: IPAssignmentTypeSchema,
    IPAvailabilitiesList: IPAvailabilitiesListSchema,
    IPReservation: IPReservationSchema,
    IPReservationFacility: IPReservationFacilitySchema,
    IPReservationMetro: IPReservationMetroSchema,
    IPReservationType: IPReservationTypeSchema,
    MetalGatewayLite: MetalGatewayLiteSchema,
    MetalGatewayState: MetalGatewayStateSchema,
    Metro: MetroSchema,
    Organization: OrganizationSchema,
    ParentBlock: ParentBlockSchema,
    Project: ProjectSchema,
    ProjectType: ProjectTypeSchema,
    User: UserSchema,
    Vrf: VrfSchema,
    VrfIpReservation: VrfIpReservationSchema,
    VrfIpReservationType: VrfIpReservationTypeSchema,
    VrfVirtualCircuit: VrfVirtualCircuitSchema,
    VrfVirtualCircuitStatus: VrfVirtualCircuitStatusSchema,
    FindIPAddressById200Response: FindIPAddressById200ResponseSchema,
  })
  .get('/ips/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IpsModel.findIPAddressByIdParams,
    query: IpsModel.findIPAddressByIdQuery,
    response: { 200: 'FindIPAddressById200Response', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['IPAddresses'],
      summary: 'Retrieve an ip address',
      description: 'Returns a single ip address if the user has access.',
      operationId: 'findIPAddressById',
    },
  })
  .delete('/ips/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.deleteIPAddressParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['IPAddresses'],
      summary: 'Unassign an ip address',
      description:
        'This call can be used to un-assign an IP assignment or delete\nan IP reservation.\n\nUn-assign an IP address record.\nUse the assignment UUID you\nget after attaching the IP. This will remove the relationship between an IP and the device or metal gateway and will make the IP address available to be assigned to another device, once the IP has been un-configured from the network.\n\nDelete an IP reservation.\nUse the reservation UUID you get after adding the IP to the project. This will permanently delete the IP block reservation from the project.\n',
      operationId: 'deleteIPAddress',
    },
  })
  .patch('/ips/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: IpsModel.updateIPAddressParams,
    query: IpsModel.updateIPAddressQuery,
    body: 'IPAssignmentUpdateInput',
    response: { 200: 'FindIPAddressById200Response', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['IPAddresses'],
      summary: 'Update an ip address',
      description: 'Update details about an ip address',
      operationId: 'updateIPAddress',
    },
  })
  .get('/ips/:id/available', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IpsModel.findIPAvailabilitiesParams,
    query: IpsModel.findIPAvailabilitiesQuery,
    response: { 200: 'IPAvailabilitiesList', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['IPAddresses'],
      summary: 'Retrieve all available subnets of a particular reservation',
      description: 'Provides a list of IP resevations for a single project.',
      operationId: 'findIPAvailabilities',
    },
  })
  .get('/ips/:id/customdata', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.findIPAddressCustomdataParams,
    response: { 200: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['IPAddresses'],
      summary: 'Retrieve the custom metadata of an IP Reservation or IP Assignment',
      description:
        'Provides the custom metadata stored for this IP Reservation or IP Assignment in json format',
      operationId: 'findIPAddressCustomdata',
    },
  })

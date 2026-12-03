import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatesubnetcidrreservationModel } from './model'

export const actionCreatesubnetcidrreservation = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateSubnetCidrReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesubnetcidrreservationModel.GET_CreateSubnetCidrReservationQuery,
    headers: ActionCreatesubnetcidrreservationModel.GET_CreateSubnetCidrReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a subnet CIDR reservation. For information about subnet CIDR reservations, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/subnet-cidr-reservation.html">Subnet CIDR reservations</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'GET_CreateSubnetCidrReservation',
    },
  })
  .post('/#Action=CreateSubnetCidrReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesubnetcidrreservationModel.POST_CreateSubnetCidrReservationQuery,
    headers: ActionCreatesubnetcidrreservationModel.POST_CreateSubnetCidrReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a subnet CIDR reservation. For information about subnet CIDR reservations, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/subnet-cidr-reservation.html">Subnet CIDR reservations</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'POST_CreateSubnetCidrReservation',
    },
  })

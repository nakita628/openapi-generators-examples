import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  CapacityReservationInstancePlatformSchema,
  DoubleWithConstraintsSchema,
  InstanceTypeSchema,
  IntegerWithConstraintsSchema,
  ReservationFleetInstanceSpecificationSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatecapacityreservationfleetModel } from './model'

export const actionCreatecapacityreservationfleet = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CapacityReservationInstancePlatform: CapacityReservationInstancePlatformSchema,
    DoubleWithConstraints: DoubleWithConstraintsSchema,
    InstanceType: InstanceTypeSchema,
    IntegerWithConstraints: IntegerWithConstraintsSchema,
    ReservationFleetInstanceSpecification: ReservationFleetInstanceSpecificationSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateCapacityReservationFleet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecapacityreservationfleetModel.GET_CreateCapacityReservationFleetQuery,
    headers: ActionCreatecapacityreservationfleetModel.GET_CreateCapacityReservationFleetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a Capacity Reservation Fleet. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-cr-fleets.html#create-crfleet">Create a Capacity Reservation Fleet</a> in the Amazon EC2 User Guide.',
      operationId: 'GET_CreateCapacityReservationFleet',
    },
  })
  .post('/#Action=CreateCapacityReservationFleet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecapacityreservationfleetModel.POST_CreateCapacityReservationFleetQuery,
    headers: ActionCreatecapacityreservationfleetModel.POST_CreateCapacityReservationFleetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a Capacity Reservation Fleet. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-cr-fleets.html#create-crfleet">Create a Capacity Reservation Fleet</a> in the Amazon EC2 User Guide.',
      operationId: 'POST_CreateCapacityReservationFleet',
    },
  })

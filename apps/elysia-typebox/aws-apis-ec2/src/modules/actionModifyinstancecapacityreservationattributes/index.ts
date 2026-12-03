import { Elysia, t } from 'elysia'
import {
  CapacityReservationIdSchema,
  CapacityReservationPreferenceSchema,
  CapacityReservationTargetSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyinstancecapacityreservationattributesModel } from './model'

export const actionModifyinstancecapacityreservationattributes = new Elysia()
  .model({
    CapacityReservationId: CapacityReservationIdSchema,
    CapacityReservationPreference: CapacityReservationPreferenceSchema,
    CapacityReservationTarget: CapacityReservationTargetSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyInstanceCapacityReservationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyinstancecapacityreservationattributesModel.GET_ModifyInstanceCapacityReservationAttributesQuery,
    headers:
      ActionModifyinstancecapacityreservationattributesModel.GET_ModifyInstanceCapacityReservationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure an instance to target a specific Capacity Reservation, run in any <code>open</code> Capacity Reservation with matching attributes, or run On-Demand Instance capacity.',
      operationId: 'GET_ModifyInstanceCapacityReservationAttributes',
    },
  })
  .post('/#Action=ModifyInstanceCapacityReservationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyinstancecapacityreservationattributesModel.POST_ModifyInstanceCapacityReservationAttributesQuery,
    headers:
      ActionModifyinstancecapacityreservationattributesModel.POST_ModifyInstanceCapacityReservationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure an instance to target a specific Capacity Reservation, run in any <code>open</code> Capacity Reservation with matching attributes, or run On-Demand Instance capacity.',
      operationId: 'POST_ModifyInstanceCapacityReservationAttributes',
    },
  })

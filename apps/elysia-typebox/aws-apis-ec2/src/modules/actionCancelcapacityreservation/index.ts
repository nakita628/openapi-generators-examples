import { Elysia, t } from 'elysia'
import { ActionCancelcapacityreservationModel } from './model'

export const actionCancelcapacityreservation = new Elysia()
  .get('/#Action=CancelCapacityReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelcapacityreservationModel.GET_CancelCapacityReservationQuery,
    headers: ActionCancelcapacityreservationModel.GET_CancelCapacityReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Cancels the specified Capacity Reservation, releases the reserved capacity, and changes the Capacity Reservation's state to <code>cancelled</code>.</p> <p>Instances running in the reserved capacity continue running until you stop them. Stopped instances that target the Capacity Reservation can no longer launch. Modify these instances to either target a different Capacity Reservation, launch On-Demand Instance capacity, or run in any open Capacity Reservation that has matching attributes and sufficient capacity.</p>",
      operationId: 'GET_CancelCapacityReservation',
    },
  })
  .post('/#Action=CancelCapacityReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelcapacityreservationModel.POST_CancelCapacityReservationQuery,
    headers: ActionCancelcapacityreservationModel.POST_CancelCapacityReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Cancels the specified Capacity Reservation, releases the reserved capacity, and changes the Capacity Reservation's state to <code>cancelled</code>.</p> <p>Instances running in the reserved capacity continue running until you stop them. Stopped instances that target the Capacity Reservation can no longer launch. Modify these instances to either target a different Capacity Reservation, launch On-Demand Instance capacity, or run in any open Capacity Reservation that has matching attributes and sufficient capacity.</p>",
      operationId: 'POST_CancelCapacityReservation',
    },
  })

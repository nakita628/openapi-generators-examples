import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  TimeMachineSchema,
} from '../../components/schemas'
import { TimeMachinesModel } from './model'

export const timeMachines = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    TimeMachine: TimeMachineSchema,
  })
  .get('/time_machines/:time-machine-name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TimeMachinesModel.retrieve_a_time_machineParams,
    headers: TimeMachinesModel.retrieve_a_time_machineHeaders,
    response: {
      200: TimeMachinesModel.retrieve_a_time_machineResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['time_machines'],
      summary: 'Retrieve a time machine',
      description:
        "Retrieves the time machine. Currently only one time machine is available per site and is named 'delorean'.\n",
      operationId: 'retrieve_a_time_machine',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/time_machines/:time-machine-name/travel_forward', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TimeMachinesModel.travel_forwardParams,
    headers: TimeMachinesModel.travel_forwardHeaders,
    body: TimeMachinesModel.travel_forwardBody,
    response: {
      200: TimeMachinesModel.travel_forwardResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['time_machines'],
      summary: 'Travel forward',
      description:
        'Travel forward in time. This operation is **asynchronous**\n.\nYou need to check if the "start afresh" operation has completed by checking if the time travel status is **successful**\nby retrieving the time machine in a loop with a minimum delay of 3 secs between two retrieve requests.\nUse method **waitForTimeTravelCompletion()** on the returned time_machine resource which will block until the time travel completes. Use method **waitForTimeTravelCompletion()** on the returned time_machine resource which will block until the time travel completes.\n',
      operationId: 'travel_forward',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/time_machines/:time-machine-name/start_afresh', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TimeMachinesModel.start_afreshParams,
    headers: TimeMachinesModel.start_afreshHeaders,
    body: TimeMachinesModel.start_afreshBody,
    response: {
      200: TimeMachinesModel.start_afreshResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['time_machines'],
      summary: 'Start afresh',
      description:
        'Restart the time machine. This will clear the "customer" data like customer details, subscriptions, invoices, transactions. Also a time travel is initiated to travel back to specified genesis time.\n\n**Note:**\nThis API call is asynchronous.\nYou need to check if the "start afresh" operation has completed by checking if the time travel status is **successful**\nby retrieving the time machine in a loop with a minimum delay of 3 secs between two retrieve requests. In case you are using any of the client libraries, use the **wait for time travel completion**\nfunction provided as a instance method in the library.\nUse method **waitForTimeTravelCompletion()** on the returned **time_machine** resource which will block until the time travel completes. Use method **waitForTimeTravelCompletion()** on the returned **time_machine** resource which will block until the time travel completes. Use method **wait_for_time_travel_completion** on the returned **time_machine** resource which will block until the time travel completes. Use method **wait_for_time_travel_completion** on the returned **time_machine** resource which will block until the time travel completes. Use method **WaitForTimeTravelCompletion** on the returned **time_machine** resource which will block until the time travel completes. Use method **wait_for_time_travel_completion** on the returned **time_machine** resource which will block until the time travel completes. Use method **waitForTimeTravelCompletion** on the returned **time_machine** resource which will block until the time travel completes. Use method **wait_for_time_travel_completion** on the returned **time_machine** resource which will block until the time travel completes.\n',
      operationId: 'start_afresh',
      security: [{ BasicAuth: [] }],
    },
  })

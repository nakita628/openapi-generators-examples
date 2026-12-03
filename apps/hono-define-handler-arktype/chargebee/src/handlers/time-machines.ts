import { Hono } from 'hono'
import {
  getTimeMachinesTimeMachineNameHandler,
  postTimeMachinesTimeMachineNameTravelForwardHandler,
  postTimeMachinesTimeMachineNameStartAfreshHandler,
} from '../routes'

export const timeMachinesHandler = new Hono()
  .get(
    '/time_machines/:time-machine-name',
    getTimeMachinesTimeMachineNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/time_machines/:time-machine-name/travel_forward',
    postTimeMachinesTimeMachineNameTravelForwardHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/time_machines/:time-machine-name/start_afresh',
    postTimeMachinesTimeMachineNameStartAfreshHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )

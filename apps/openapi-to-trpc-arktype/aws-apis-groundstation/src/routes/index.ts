import { initTRPC } from '@trpc/server'
import { contactRouter } from './contact'
import { configRouter } from './config'
import { dataflowEndpointGroupRouter } from './dataflow-endpoint-group'
import { ephemerisRouter } from './ephemeris'
import { missionprofileRouter } from './missionprofile'
import { agentRouter } from './agent'
import { minuteUsageRouter } from './minute-usage'
import { satelliteRouter } from './satellite'
import { contactsRouter } from './contacts'
import { ephemeridesRouter } from './ephemerides'
import { groundstationRouter } from './groundstation'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  contact: contactRouter,
  config: configRouter,
  dataflowEndpointGroup: dataflowEndpointGroupRouter,
  ephemeris: ephemerisRouter,
  missionprofile: missionprofileRouter,
  agent: agentRouter,
  minuteUsage: minuteUsageRouter,
  satellite: satelliteRouter,
  contacts: contactsRouter,
  ephemerides: ephemeridesRouter,
  groundstation: groundstationRouter,
  tags: tagsRouter,
})

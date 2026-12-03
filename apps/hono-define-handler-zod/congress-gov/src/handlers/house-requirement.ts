import { Hono } from 'hono'
import {
  getHouseRequirementHandler,
  getHouseRequirementRequirementNumberHandler,
  getHouseRequirementRequirementNumberMatchingCommunicationsHandler,
} from '../routes'

export const houseRequirementHandler = new Hono()
  .get(
    '/house-requirement',
    getHouseRequirementHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/house-requirement/:requirementNumber',
    getHouseRequirementRequirementNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/house-requirement/:requirementNumber/matching-communications',
    getHouseRequirementRequirementNumberMatchingCommunicationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )

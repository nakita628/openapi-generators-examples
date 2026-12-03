import { Hono } from 'hono'
import {
  getActionGetInstanceTypesFromInstanceRequirementsHandler,
  postActionGetInstanceTypesFromInstanceRequirementsHandler,
} from '../routes'

export const actionGetInstanceTypesFromInstanceRequirementsHandler = new Hono()
  .get(
    '/#Action=GetInstanceTypesFromInstanceRequirements',
    getActionGetInstanceTypesFromInstanceRequirementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetInstanceTypesFromInstanceRequirements',
    postActionGetInstanceTypesFromInstanceRequirementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

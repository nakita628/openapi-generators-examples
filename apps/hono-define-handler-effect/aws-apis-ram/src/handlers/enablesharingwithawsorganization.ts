import { Hono } from 'hono'
import { postEnablesharingwithawsorganizationHandler } from '../routes'

export const enablesharingwithawsorganizationHandler = new Hono().post(
  '/enablesharingwithawsorganization',
  postEnablesharingwithawsorganizationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)

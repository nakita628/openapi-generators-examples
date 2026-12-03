import { Hono } from 'hono'
import {
  getActionModifyVolumeAttributeHandler,
  postActionModifyVolumeAttributeHandler,
} from '../routes'

export const actionModifyVolumeAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyVolumeAttribute',
    getActionModifyVolumeAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVolumeAttribute',
    postActionModifyVolumeAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

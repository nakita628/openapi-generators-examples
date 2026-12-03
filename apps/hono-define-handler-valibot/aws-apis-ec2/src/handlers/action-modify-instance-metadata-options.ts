import { Hono } from 'hono'
import {
  getActionModifyInstanceMetadataOptionsHandler,
  postActionModifyInstanceMetadataOptionsHandler,
} from '../routes'

export const actionModifyInstanceMetadataOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceMetadataOptions',
    getActionModifyInstanceMetadataOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyInstanceMetadataOptions',
    postActionModifyInstanceMetadataOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

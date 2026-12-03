import { Hono } from 'hono'
import { getActionGetTopicAttributesHandler, postActionGetTopicAttributesHandler } from '../routes'

export const actionGetTopicAttributesHandler = new Hono()
  .get(
    '/#Action=GetTopicAttributes',
    getActionGetTopicAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetTopicAttributes',
    postActionGetTopicAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getActionSetTopicAttributesHandler, postActionSetTopicAttributesHandler } from '../routes'

export const actionSetTopicAttributesHandler = new Hono()
  .get(
    '/#Action=SetTopicAttributes',
    getActionSetTopicAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetTopicAttributes',
    postActionSetTopicAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

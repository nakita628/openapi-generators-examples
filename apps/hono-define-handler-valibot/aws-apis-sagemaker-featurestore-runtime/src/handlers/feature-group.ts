import { Hono } from 'hono'
import {
  deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTimeHandler,
  getFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringHandler,
  putFeatureGroupFeatureGroupNameHandler,
} from '../routes'

export const featureGroupHandler = new Hono()
  .delete(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString&EventTime',
    deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTimeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString',
    getFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/FeatureGroup/:FeatureGroupName',
    putFeatureGroupFeatureGroupNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
